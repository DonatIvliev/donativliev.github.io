import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navLinks, site } from "@/data/site";

/* Which section is crossing the middle of the screen. "top" is the hero. */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    const els = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return active;
};

const Nav = () => {
  const active = useActiveSection(["top", ...navLinks.map((l) => l.id)]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-bg/90 text-fg backdrop-blur-md">
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="t-wordmark text-[1.05rem]" onClick={() => setOpen(false)}>
          {site.name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => {
              const current = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={current ? "location" : undefined}
                    className={`relative block py-2 text-[0.95rem] font-[540] transition-colors ${current ? "text-fg" : "text-fg-2 hover:text-fg"}`}
                  >
                    {link.label}
                    {current && (
                      <motion.span
                        layoutId="nav-current"
                        className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-fg"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={site.resume} target="_blank" rel="noopener" className="btn btn-secondary hidden !min-h-[38px] !px-4 text-[0.9rem] md:inline-flex">
          Resume
        </a>

        <button
          type="button"
          className="-mr-2 px-2 py-2 text-[0.95rem] font-[600] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-bg md:hidden">
          <nav aria-label="Sections" className="wrap py-3">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id} className="border-b border-rule last:border-b-0">
                  <a href={`#${link.id}`} className="block py-3.5 text-[1.125rem] font-[600]" onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pb-4 pt-5">
              <a href={site.resume} target="_blank" rel="noopener" className="btn btn-primary">
                Read my resume
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener" className="btn btn-secondary">
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Nav;
