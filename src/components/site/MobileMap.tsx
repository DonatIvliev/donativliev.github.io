import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { hub, lineById, lines, stopById, stopsOf, type LineId, type Stop } from "@/data/site";
import { LineKey } from "./parts";

/*
 * The career map for phones. The three lines fork down from Business & Technology,
 * one column each. Tap a line or a station, or swipe the cards, and the map follows.
 */

const HUB = { x: 180, y: 46 };
const COL: Record<LineId, number> = { rbc: 87, uni: 180, lead: 273 };
const FIRST = 156;
const GAP = 33;
const EASE = [0.65, 0, 0.35, 1] as const;

const path = (line: LineId) => {
  const end = FIRST + (stopsOf(line).length - 1) * GAP;
  if (line === "uni") return `M${HUB.x} ${HUB.y} V${end}`;
  const x = COL[line];
  return `M${HUB.x} ${HUB.y} L${x} ${HUB.y + Math.abs(x - HUB.x)} V${end}`;
};

const stopY = (s: Stop) => FIRST + stopsOf(s.line).findIndex((x) => x.id === s.id) * GAP;

const ORDER: LineId[] = ["rbc", "uni", "lead"];

type Props = {
  onOpen: (stop: Stop) => void;
  onHub: () => void;
};

const MobileMap = ({ onOpen, onHub }: Props) => {
  const reduce = useReducedMotion();
  const [line, setLine] = useState<LineId>("rbc");
  const [active, setActive] = useState<string>(stopsOf("rbc")[0].id);
  const trackRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);

  /* Parallax: the dot grid drifts against the lines as the page scrolls. */
  const { scrollYProgress } = useScroll({ target: boardRef, offset: ["start end", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -18, reduce ? 0 : 18]);

  const scrollToCard = (id: string, smooth: boolean) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(`[data-card="${id}"]`);
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - 20, behavior: smooth && !reduce ? "smooth" : "auto" });
  };

  /* A new line starts at its first station, or at the station that was tapped. */
  useEffect(() => {
    const target = pending.current ?? stopsOf(line)[0].id;
    pending.current = null;
    setActive(target);
    requestAnimationFrame(() => scrollToCard(target, false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line]);

  /* The card in the middle of the strip is the active station. */
  useEffect(() => {
    const root = trackRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute("data-card") ?? "")),
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("[data-card]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [line]);

  const pickStop = (id: string) => {
    const s = stopById(id);
    if (!s) return;
    if (s.line !== line) {
      pending.current = id;
      setLine(s.line);
      return;
    }
    setActive(id);
    scrollToCard(id, true);
  };

  const current = lineById(line);
  const list = stopsOf(line);

  return (
    <div>
      <div ref={boardRef} className="relative overflow-hidden rounded-[3px] border border-rule bg-board">
        <motion.div
          aria-hidden
          className="absolute -inset-y-6 inset-x-0"
          style={{
            y: gridY,
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 1.3px)",
            backgroundSize: "22px 22px",
          }}
        />
        <svg viewBox="40 0 280 266" className="relative block h-auto w-full" role="group" aria-label="Career map">
          {ORDER.map((id, i) => (
            <g key={id} style={{ opacity: id === line ? 1 : 0.22, transition: "opacity 0.3s ease" }}>
              <motion.path
                d={path(id)}
                fill="none"
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: lineById(id).color }}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: EASE }}
              />
              <path
                d={path(id)}
                fill="none"
                stroke="transparent"
                strokeWidth={30}
                onClick={() => setLine(id)}
                style={{ cursor: "pointer" }}
              />
            </g>
          ))}

          {ORDER.flatMap((id) =>
            stopsOf(id).map((s) => {
              const on = s.id === active && id === line;
              return (
                <g
                  key={s.id}
                  role="button"
                  tabIndex={0}
                  aria-label={s.title}
                  aria-pressed={on}
                  className="station"
                  style={{ opacity: id === line ? 1 : 0.35, transition: "opacity 0.3s ease", cursor: "pointer" }}
                  onClick={() => pickStop(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pickStop(s.id);
                    }
                  }}
                >
                  <circle className="station-hit" cx={COL[id]} cy={stopY(s)} r={17} fill="transparent" />
                  <motion.circle
                    cx={COL[id]}
                    cy={stopY(s)}
                    initial={false}
                    animate={{ r: on ? 10 : 7 }}
                    transition={{ duration: 0.2 }}
                    fill="var(--board)"
                    strokeWidth={4}
                    style={{ stroke: lineById(id).color }}
                  />
                  <motion.circle cx={COL[id]} cy={stopY(s)} initial={false} animate={{ r: on ? 3.6 : 0 }} transition={{ duration: 0.2 }} fill="var(--fg)" />
                </g>
              );
            }),
          )}

          <g
            role="button"
            tabIndex={0}
            aria-label="Business and Technology. Read about me."
            className="hubstation"
            style={{ cursor: "pointer" }}
            onClick={onHub}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onHub();
              }
            }}
          >
            <rect className="station-hit" x={HUB.x - 88} y={4} width={176} height={60} rx={4} fill="transparent" />
            <text x={HUB.x} y={23} textAnchor="middle" className="serif" style={{ fill: "var(--fg)", fontSize: 16, fontWeight: 600 }}>
              {hub.label}
            </text>
            <circle cx={HUB.x} cy={HUB.y} r={11} fill="var(--board)" stroke="var(--fg)" strokeWidth={4.5} />
            <circle cx={HUB.x} cy={HUB.y} r={4} fill="var(--fg)" />
          </g>
        </svg>

        <div role="tablist" aria-label="Lines" className="relative grid grid-cols-3 border-t border-rule">
          {lines.map((l) => {
            const sel = l.id === line;
            return (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={sel}
                aria-controls="line-cards"
                onClick={() => setLine(l.id)}
                className={`flex flex-col items-center gap-1.5 py-3 text-[0.9rem] font-[640] transition-colors ${sel ? "text-fg" : "text-fg-2"}`}
              >
                <LineKey line={l.id} width={sel ? 30 : 18} />
                {l.short}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="line-cards"
        ref={trackRef}
        role="tabpanel"
        aria-label={current.name}
        className="relative -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {list.map((s, i) => (
          <article
            key={s.id}
            data-card={s.id}
            className="flex w-[84%] shrink-0 snap-start flex-col rounded-[3px] border border-rule bg-bg p-5"
          >
            <p className="flex items-center gap-2.5 t-label">
              <LineKey line={s.line} width={20} />
              {current.short}, stop {i + 1} of {list.length}
            </p>
            <h3 className="t-h3 mt-2 text-[1.35rem] text-fg">{s.title}</h3>
            {s.meta && <p className="mt-1 t-small t-muted">{s.meta}</p>}
            <p className="mt-3 text-[0.975rem] font-[560] leading-[1.45] text-fg">{s.lead}</p>
            <ul className="mt-2 space-y-1">
              {s.facts.slice(0, 2).map((f) => (
                <li key={f} className="relative pl-4 text-[0.925rem] leading-[1.45] text-fg/85">
                  <span aria-hidden className="absolute left-0 top-[0.6em] h-[5px] w-[5px]" style={{ background: current.color }} />
                  {f}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => onOpen(s)} className="link mt-auto self-start pt-3 text-[0.95rem] font-[600] text-fg">
              Read the full entry
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MobileMap;
