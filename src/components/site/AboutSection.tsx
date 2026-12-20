import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { about, site } from "@/data/site";
import headshot from "@/assets/headshot.jpg";

const useWide = () => {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
};

/* A short summary in the format of an executive bio. The resume has the detail. */
const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useWide();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  /* On large screens the portrait moves a little slower than the text beside it. */
  const photoY = useTransform(scrollYProgress, [0, 1], [reduce || !wide ? 0 : 36, reduce || !wide ? 0 : -36]);

  return (
    <section id="about" ref={ref} className="section bg-bg-2">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex items-center justify-between gap-6 lg:col-span-4 lg:block">
          <h2 className="t-h2 text-fg">About</h2>
          <motion.img
            src={headshot}
            alt="Portrait of Donat Ivliev"
            width={400}
            height={400}
            loading="lazy"
            style={{ y: photoY }}
            className="h-20 w-20 shrink-0 rounded-full object-cover lg:mt-10 lg:h-auto lg:w-full lg:max-w-[260px] lg:rounded-[2px]"
          />
        </div>

        <div className="lg:col-span-8 lg:pt-2">
          <ul className="space-y-4">
            {about.points.map((p) => (
              <li key={p} className="serif relative pl-7 text-[1.15rem] font-[450] leading-[1.38] text-fg lg:text-[1.6rem]">
                <span aria-hidden className="absolute left-0 top-[0.55em] h-[7px] w-[7px] bg-fg" />
                {p}
              </li>
            ))}
          </ul>

          <dl className="mt-10 border-b border-rule">
            {about.skills.map((g) => (
              <div key={g.group} className="grid gap-x-10 gap-y-1 border-t border-rule py-4 sm:grid-cols-[150px_1fr]">
                <dt className="t-label pt-[0.15rem]">{g.group}</dt>
                <dd className="text-fg/85">{g.items}</dd>
              </div>
            ))}
          </dl>

          <a href={site.resume} target="_blank" rel="noopener" className="link mt-6 inline-block font-[600] text-fg">
            Full detail in my resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
