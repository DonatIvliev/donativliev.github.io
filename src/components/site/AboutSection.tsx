import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { about } from "@/data/site";
import headshot from "@/assets/headshot.jpg";

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  /* The portrait moves a little slower than the text beside it. */
  const photoY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40]);

  return (
    <section id="about" ref={ref} className="section bg-bg-2">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="t-h2 text-fg">About</h2>
          <motion.img
            src={headshot}
            alt="Portrait of Donat Ivliev"
            width={400}
            height={400}
            loading="lazy"
            style={{ y: photoY }}
            className="mt-10 aspect-square w-full max-w-[300px] rounded-[2px] object-cover"
          />
        </div>
        <div className="lg:col-span-8 lg:pt-3">
          <p className="serif max-w-[30ch] text-[clamp(1.5rem,2.4vw,2rem)] font-[450] leading-[1.3] text-fg">{about.lead}</p>
          <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.65] text-fg/85">{about.body}</p>
          <dl className="mt-12 border-b border-rule">
            {about.facts.map((f) => (
              <div key={f.term} className="grid gap-x-10 gap-y-1 border-t border-rule py-4 sm:grid-cols-[150px_1fr]">
                <dt className="t-label pt-[0.15rem]">{f.term}</dt>
                <dd className="max-w-[64ch] text-fg/85">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
