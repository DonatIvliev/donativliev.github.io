import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { motion, type MotionValue, useReducedMotion } from "framer-motion";
import { distanceTo, hub, lineById, stops, trackLength, tracks, type LineId, type Stop } from "@/data/site";

/*
 * The career map: three lines drawn on 45 and 90 degree angles, meeting at one interchange.
 * Three layers give depth when the map tilts: a dot grid at the back, a soft glow, then the lines.
 */

const VIEW_W = 1200;
const VIEW_H = 340;
const PERSPECTIVE = 1600;
const GRID_Z = -150;
const GLOW_Z = -45;
const ORDER: LineId[] = ["uni", "rbc", "lead"];
const DRAW = { start: 0.5, stagger: 0.12, duration: 1.1 };
const EASE = [0.65, 0, 0.35, 1] as const;

export const HUB_ID = "hub";

type Props = {
  active: string | null;
  activeLine: LineId | null;
  onActivate: (id: string | null) => void;
  onOpen: (stop: Stop) => void;
  onHub: () => void;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  children?: ReactNode;
};

const appearDelay = (s: Stop) =>
  DRAW.start + ORDER.indexOf(s.line) * DRAW.stagger + (distanceTo(s) / trackLength(s.line)) * DRAW.duration * 0.9;

const labelWidth = (text: string) => text.length * 8.1 + 8;

const NetworkMap = ({ active, activeLine, onActivate, onOpen, onHub, rotateX, rotateY, children }: Props) => {
  const reduce = useReducedMotion();
  const pointer = useRef<string>("mouse");

  const activeStop = stops.find((s) => s.id === active) ?? null;
  const focus: LineId | null = activeLine ?? activeStop?.line ?? null;
  const dim = (line: LineId) => focus !== null && focus !== line;

  const onKey = (fn: () => void) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className="relative" style={{ perspective: `${PERSPECTIVE}px`, containerType: "inline-size" }}>
      <motion.div className="relative" style={{ rotateX, rotateY, transformStyle: "preserve-3d", aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
        {/* The board with its dot grid sits furthest back, so the lines float above it */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[3px] border border-rule"
          style={{
            transform: `translateZ(${GRID_Z}px) scale(${(PERSPECTIVE - GRID_Z) / PERSPECTIVE})`,
            backgroundColor: "var(--board)",
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 1.3px)",
            backgroundSize: "26px 26px",
            backgroundPosition: "13px 13px",
          }}
        />

        {/* A soft shadow under the lines in light mode, a glow in dark mode */}
        <svg
          aria-hidden
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="absolute inset-0 h-full w-full"
          style={{ transform: `translateZ(${GLOW_Z}px) scale(${(PERSPECTIVE - GLOW_Z) / PERSPECTIVE})`, filter: "blur(7px)" }}
        >
          <g transform="translate(0 7)">
            {ORDER.map((id) => (
              <g key={id} style={{ opacity: dim(id) ? 0.15 : 1, transition: "opacity 0.3s ease" }}>
                <path
                  d={tracks[id]}
                  className="map-depth"
                  fill="none"
                  strokeWidth={15}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: lineById(id).color }}
                />
              </g>
            ))}
          </g>
        </svg>

        {/* The map */}
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full" role="group" aria-label="Career map. Three lines meet at Business and Technology.">
          {ORDER.map((id, i) => (
            <g key={id} style={{ opacity: dim(id) ? 0.22 : 1, transition: "opacity 0.3s ease" }}>
              <motion.path
                d={tracks[id]}
                fill="none"
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: lineById(id).color }}
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: DRAW.duration, delay: DRAW.start + i * DRAW.stagger, ease: EASE }}
              />
            </g>
          ))}

          {stops.map((s) => {
            const line = lineById(s.line);
            const isActive = s.id === active;
            const above = s.labelAt === "above";
            const ly = above ? s.y - 21 : s.y + 32;
            const w = labelWidth(s.label);
            const y0 = above ? s.y - 40 : s.y - 14;
            const y1 = above ? s.y + 14 : s.y + 42;
            return (
              <motion.g
                key={s.id}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduce ? 0 : appearDelay(s), duration: 0.35 }}
              >
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${s.title}, ${line.name}. Read the full entry.`}
                  className="station cursor-pointer"
                  style={{ opacity: dim(s.line) ? 0.3 : 1, transition: "opacity 0.3s ease" }}
                  onPointerDown={(e) => (pointer.current = e.pointerType)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(s.id)}
                  onFocus={() => onActivate(s.id)}
                  onClick={() => {
                    if (pointer.current !== "mouse" && !isActive) onActivate(s.id);
                    else onOpen(s);
                  }}
                  onKeyDown={onKey(() => onOpen(s))}
                >
                  <rect className="station-hit" x={s.x - w / 2 - 6} y={y0} width={w + 12} height={y1 - y0} rx={4} fill="transparent" />
                  <motion.circle
                    cx={s.x}
                    cy={s.y}
                    initial={false}
                    animate={{ r: isActive ? 11 : 8 }}
                    transition={{ duration: 0.2 }}
                    fill="var(--board)"
                    strokeWidth={4.5}
                    style={{ stroke: line.color }}
                  />
                  <motion.circle cx={s.x} cy={s.y} initial={false} animate={{ r: isActive ? 3.8 : 0 }} transition={{ duration: 0.2 }} fill="var(--fg)" />
                  <text x={s.x} y={ly} textAnchor="middle" className={`map-label ${isActive ? "is-active" : ""}`}>
                    {s.label}
                  </text>
                </g>
              </motion.g>
            );
          })}

          {/* The interchange */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Business and Technology, where the three lines meet. Read about me."
            className="hubstation cursor-pointer"
            onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(HUB_ID)}
            onFocus={() => onActivate(HUB_ID)}
            onClick={onHub}
            onKeyDown={onKey(onHub)}
          >
            <rect className="station-hit" x={hub.x - 26} y={hub.y - 28} width={320} height={56} rx={4} fill="transparent" />
            {!reduce && (
              <motion.circle
                cx={hub.x}
                cy={hub.y}
                fill="none"
                stroke="var(--fg)"
                strokeWidth={1.5}
                initial={{ r: 15, opacity: 0 }}
                animate={{ r: [15, 54], opacity: [0.5, 0] }}
                transition={{ delay: DRAW.start + DRAW.duration + 0.3, duration: 1.4, ease: "easeOut" }}
              />
            )}
            <motion.g
              initial={reduce ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.45, ease: [0.34, 1.4, 0.64, 1] }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <circle cx={hub.x} cy={hub.y} r={active === HUB_ID ? 17 : 15} fill="var(--board)" stroke="var(--fg)" strokeWidth={5} />
              <circle cx={hub.x} cy={hub.y} r={5} fill="var(--fg)" />
            </motion.g>
            <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
              <text x={hub.x + 38} y={hub.y + 9} className="map-hub">
                {hub.label}
              </text>
            </motion.g>
          </g>
        </svg>

        {/* Text panels printed in the empty corners of the board */}
        {children}
      </motion.div>
    </div>
  );
};

/* A smaller, label-free version for phones. */
export const MiniNetwork = () => (
  <svg viewBox="100 56 990 228" className="block h-auto w-full" aria-hidden>
    {ORDER.map((id) => (
      <path key={id} d={tracks[id]} fill="none" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: lineById(id).color }} />
    ))}
    {stops.map((s) => (
      <circle key={s.id} cx={s.x} cy={s.y} r={10} fill="var(--board)" strokeWidth={6} style={{ stroke: lineById(s.line).color }} />
    ))}
    <circle cx={hub.x} cy={hub.y} r={19} fill="var(--board)" stroke="var(--fg)" strokeWidth={7} />
    <circle cx={hub.x} cy={hub.y} r={6} fill="var(--fg)" />
    <text x={hub.x + 44} y={hub.y + 14} className="serif" style={{ fill: "var(--fg)", fontSize: 40, fontWeight: 560 }}>
      {hub.label}
    </text>
  </svg>
);

export default NetworkMap;
