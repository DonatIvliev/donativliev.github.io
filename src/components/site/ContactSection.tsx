import { lines, site } from "@/data/site";

/* LinkedIn is the only contact on the public site. */
const ContactSection = () => (
  <footer id="contact" className="border-t border-rule bg-bg-2 text-fg">
    <div className="wrap pb-14 pt-24 lg:pb-16 lg:pt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <div aria-hidden className="flex gap-1.5">
            {lines.map((l) => (
              <span key={l.id} className="h-[5px] w-10 rounded-full" style={{ background: l.color }} />
            ))}
          </div>
          <h2 className="t-h2 mt-8 max-w-[14ch] text-fg">Let's talk about the work.</h2>
        </div>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="text-[1.0625rem] leading-[1.6] text-fg/80">
            For more detail on any station, message me on LinkedIn.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.linkedin} target="_blank" rel="noopener" className="btn btn-primary">
              Message me on LinkedIn
            </a>
            <a href={site.resume} target="_blank" rel="noopener" className="btn btn-secondary">
              Download my resume
            </a>
          </div>
        </div>
      </div>

      <div className="mt-24 flex flex-col gap-4 border-t border-rule pt-6 t-small text-fg-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Donat Ivliev. Toronto.</p>
        <ul className="flex gap-6">
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener" className="link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#top" className="link">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
);

export default ContactSection;
