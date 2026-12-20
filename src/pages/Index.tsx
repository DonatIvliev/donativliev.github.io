import { useCallback, useEffect, useRef, useState } from "react";
import { type LineId, type Stop } from "@/data/site";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import ExperienceSection from "@/components/site/ExperienceSection";
import AboutSection from "@/components/site/AboutSection";
import ContactSection from "@/components/site/ContactSection";

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ block: "start" });

const Index = () => {
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef<number>();

  /* Old addresses such as /about arrive as /#about. Wait a frame so the layout is ready. */
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => scrollToId(id), 120);
    return () => window.clearTimeout(t);
  }, []);

  /* Selecting a station scrolls to its entry and marks it for a moment. */
  const openStop = useCallback((stop: Stop) => {
    scrollToId(`stop-${stop.id}`);
    window.clearTimeout(flashTimer.current);
    setFlash(stop.id);
    flashTimer.current = window.setTimeout(() => setFlash(null), 1800);
  }, []);

  const openLine = useCallback((id: LineId) => scrollToId(`line-${id}`), []);
  const openAbout = useCallback(() => scrollToId("about"), []);

  return (
    <>
      <a
        href="#about"
        className="sr-only z-[60] rounded-[2px] border border-rule bg-bg px-4 py-3 text-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to about
      </a>
      <Nav />
      <main>
        <Hero onOpen={openStop} onHub={openAbout} onLine={openLine} />
        <AboutSection />
        <ExperienceSection flash={flash} />
      </main>
      <ContactSection />
    </>
  );
};

export default Index;
