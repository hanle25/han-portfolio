import { button, layout, typography } from "@/styles/theme";

export default function ContactTerminal() {
  return (
    <section id="contact" className={layout.section}>
      <div className={layout.containerWide}>
        <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
          <div>
            <p className={typography.label}>CONTACT</p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Contact.
            </h2>

            <p className={`mt-5 ${typography.body}`}>
              Want to connect about internships, software projects, data
              science, or collaboration? Send me a message directly.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:han.ldg25@gmail.com" className={button.primary}>
                Email Me
              </a>

              <a
                href="https://github.com/hanle25"
                target="_blank"
                rel="noopener noreferrer"
                className={button.secondary}
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="border border-border bg-card">
            <div className="border-b border-border px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
              ~ shell
            </div>

            <div className="p-6 font-mono text-sm leading-8">
              <p className="text-muted-light">$ contact --email</p>
              <p className="text-foreground">han.ldg25@gmail.com</p>

              <p className="mt-6 text-muted-light">$ open --github</p>
              <p className="text-foreground">github.com/hanle25</p>

              <p className="mt-6 text-muted-light">$ status</p>
              <p className="text-foreground">
                Open to internships in software development, data engineering,
                data analysis, and full-stack development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}