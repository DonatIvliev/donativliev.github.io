import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { lines, stopsOf, type Line } from "@/data/site";
import { StopPhoto } from "./parts";

/* Each line set out in full: a rail in the line's colour, one station per entry. */

const LineBlock = ({ line, flash }: { line: Line; flash: string | null }) => {
  const reduce = useReducedMotion();
  const railRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 75%", "end 60%"] });
  const list = stopsOf(line.id);

  return (
    <div id={`line-${line.id}`} className="scroll-mt-[calc(var(--nav-h)+28px)] pt-14 first:pt-10 lg:pt-20 lg:first:pt-16">
      <div className="grid gap-4 border-t border-fg pt-6 lg:grid-cols-12 lg:gap-12">
        <div className="flex items-center gap-4 lg:col-span-4">
          <span aria-hidden className="h-[6px] w-10 shrink-0 rounded-full" style={{ background: line.color }} />
          <h3 className="text-[1.375rem] font-[700] leading-tight text-fg [font-stretch:104%]">{line.name}</h3>
        </div>
        {(line.title || line.dates) && (
          <div className="lg:col-span-8">
            {line.title && <p className="font-[600] text-fg">{line.title}</p>}
            {line.dates && <p className="t-small t-muted">{line.dates}</p>}
          </div>
        )}
      </div>

      <ol ref={railRef} className="relative mt-4">
        <span aria-hidden className="absolute bottom-10 left-[7px] top-10 w-[3px] rounded-full opacity-25" style={{ background: line.color }} />
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute bottom-10 left-[7px] top-10 w-[3px] origin-top rounded-full"
            style={{ background: line.color, scaleY: scrollYProgress }}
          />
        )}
        {list.map((s) => (
          <li
            key={s.id}
            id={`stop-${s.id}`}
            className={`relative grid scroll-mt-[calc(var(--nav-h)+28px)] gap-x-12 gap-y-3 py-6 pl-11 lg:gap-y-4 lg:py-8 transition-colors duration-700 lg:grid-cols-12 lg:pl-0 ${
              flash === s.id ? "bg-bg-2" : "bg-transparent"
            }`}
          >
            <span
              aria-hidden
              className="absolute left-0 top-[1.75rem] h-[17px] w-[17px] rounded-full border-[4px] bg-bg lg:top-[2.36rem]"
              style={{ borderColor: line.color }}
            />
            <div className="lg:col-span-4 lg:pl-11">
              <h4 className="t-h3 text-[1.35rem] text-fg lg:text-[1.55rem]">{s.title}</h4>
              {s.meta && <p className="mt-1.5 t-label">{s.meta}</p>}
            </div>
            <div className={s.photo ? "lg:col-span-5" : "lg:col-span-8"}>
              <p className="text-[1.0625rem] font-[560] leading-[1.5] text-fg">{s.lead}</p>
              <ul className="mt-3 space-y-1.5">
                {s.facts.map((f) => (
                  <li key={f} className="relative pl-5 leading-[1.55] text-fg/85">
                    <span aria-hidden className="absolute left-0 top-[0.66em] h-[6px] w-[6px]" style={{ background: line.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {s.photo && (
              <div className="lg:col-span-3">
                <StopPhoto photo={s.photo} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

const ExperienceSection = ({ flash }: { flash: string | null }) => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2 className="t-h2 text-fg">Experience</h2>
      {lines.map((l) => (
        <LineBlock key={l.id} line={l} flash={flash} />
      ))}
    </div>
  </section>
);

export default ExperienceSection;
