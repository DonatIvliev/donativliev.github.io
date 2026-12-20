import { useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { hub, lineById, lines, site, stops, type LineId, type Stop } from "@/data/site";
import NetworkMap, { HUB_ID, MiniNetwork } from "./NetworkMap";
import { LineKey } from "./parts";

type Props = {
  onOpen: (stop: Stop) => void;
  onHub: () => void;
  onLine: (id: LineId) => void;
};

const Hero = ({ onOpen, onHub, onLine }: Props) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const [activeLine, setActiveLine] = useState<LineId | null>(null);

  /* Scroll: the headline drifts slower than the page and the map tips back. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 14]);

  /* Pointer: the map tilts toward the cursor, so the board behind it shifts. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 70, damping: 18, mass: 0.7 });
  const rotateY = useTransform(sx, (v) => v * 4.5);
  const pointerTilt = useTransform(sy, (v) => -v * 3);
  const rotateX = useTransform([pointerTilt, scrollTilt], ([a, b]: number[]) => a + b);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    px.set(((e.clientX - box.left) / box.width) * 2 - 1);
    py.set(((e.clientY - box.top) / box.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const current = stops.find((s) => s.id === active) ?? null;
  const currentLine = current ? lineById(current.line) : null;

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-x-clip bg-bg pb-20 pt-[calc(var(--nav-h)+44px)] text-fg lg:pb-24 lg:pt-[calc(var(--nav-h)+48px)]"
    >
      <div className="wrap">
        <motion.div style={{ y: headY }}>
          <h1>
            <span className="sr-only">{site.name}. </span>
            <span className="t-headline block max-w-[24ch] text-[clamp(2.7rem,min(5.4vw,9.4vh),5rem)] text-fg">{site.statement}</span>
          </h1>
          <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.6] text-fg/80 lg:col-span-6">{site.intro}</p>
            <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <a href={site.resume} target="_blank" rel="noopener" className="btn btn-primary">
                  Read my resume
                </a>
                <a href={site.linkedin} target="_blank" rel="noopener" className="btn btn-secondary">
                  Connect on LinkedIn
                </a>
              </div>
              <p className="flex items-start gap-2.5 t-small text-fg-2">
                <span aria-hidden className="mt-[0.5em] h-[7px] w-[7px] shrink-0 rounded-full bg-gold" />
                {site.status}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Desktop: the career map, with its key and a panel for the selected station in its empty corners */}
        <div className="mt-11 hidden lg:block">
          <NetworkMap
            active={active}
            activeLine={activeLine}
            onActivate={setActive}
            onOpen={onOpen}
            onHub={onHub}
            rotateX={rotateX}
            rotateY={rotateY}
          >
            <div className="absolute left-[2.6%] top-[7%] w-[37%]" aria-live="polite" style={{ fontSize: "max(12px, 1.26cqw)" }}>
              {current && currentLine ? (
                <div key={current.id}>
                  <p className="flex items-center gap-[0.7em] text-[0.88em] font-[600] text-fg-2">
                    <LineKey line={current.line} width={22} />
                    {currentLine.name}
                  </p>
                  <p className="t-h3 mt-[0.35em] text-[1.6em] leading-[1.15] text-fg">{current.title}</p>
                  <p className="mt-[0.35em] leading-[1.45] text-fg/80">{current.lead}</p>
                  <button type="button" onClick={() => onOpen(current)} className="link mt-[0.4em] font-[600] text-fg">
                    Read the full entry
                  </button>
                </div>
              ) : active === HUB_ID ? (
                <div>
                  <p className="t-h3 text-[1.6em] leading-[1.15] text-fg">{hub.note}</p>
                  <button type="button" onClick={onHub} className="link mt-[0.5em] font-[600] text-fg">
                    Read about me
                  </button>
                </div>
              ) : (
                <p className="leading-[1.5] text-fg-2">Point at a station to preview it. Select it to read more.</p>
              )}
            </div>

            <ul className="absolute bottom-[7%] left-[2.6%] w-[34%] space-y-[0.2em]" style={{ fontSize: "max(12px, 1.2cqw)" }}>
              {lines.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onPointerEnter={() => setActiveLine(l.id)}
                    onPointerLeave={() => setActiveLine(null)}
                    onFocus={() => setActiveLine(l.id)}
                    onBlur={() => setActiveLine(null)}
                    onClick={() => onLine(l.id)}
                    className="flex items-center gap-[0.75em] py-[0.15em] text-left font-[560] text-fg/85 hover:text-fg"
                  >
                    <LineKey line={l.id} width={24} />
                    {l.name}
                  </button>
                </li>
              ))}
            </ul>
          </NetworkMap>
        </div>

        {/* Phones and tablets: a compact version of the map and its key */}
        <div className="mt-12 lg:hidden">
          <div className="rounded-[3px] border border-rule bg-board px-4 py-5">
            <MiniNetwork />
          </div>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {lines.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => onLine(l.id)} className="flex w-full items-center gap-3 py-3 text-left font-[560] text-fg">
                  <LineKey line={l.id} />
                  {l.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
