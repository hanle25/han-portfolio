import Typewriter from "@/components/Typewriter";
import { button, layout, typography } from "@/styles/theme";

export default function ContactTerminal() {
  return (
    <section id="contact" className={layout.section}>
      <div className={layout.containerWide}>
        <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
          <div data-reveal>
            <p className={typography.label}><span aria-hidden={true} className="label-star">✦</span>CONTACT</p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Contact.
            </h2>

            <p className={`mt-5 ${typography.body}`}>
              Hiring an ML, data science, or developer intern? I&apos;d love to
              hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/contact" className={button.primary}>
                Contact Me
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

          <div
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="border border-border bg-card"
          >
            <div className="border-b border-border px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
              ~ shell
            </div>

            <Typewriter
              startOn="view"
              className="p-6 font-mono text-sm leading-8"
              lines={[
                {
                  text: "$ contact --email",
                  className: "text-muted-light",
                  typed: true,
                },
                { text: "han.ldg25@gmail.com", className: "text-foreground" },
                {
                  text: "$ open --github",
                  className: "mt-6 text-muted-light",
                  typed: true,
                },
                { text: "github.com/hanle25", className: "text-foreground" },
                {
                  text: "$ status",
                  className: "mt-6 text-muted-light",
                  typed: true,
                },
                {
                  text: "Open to machine learning, data science, and software engineering internships. Graduating May 2027.",
                  className: "text-foreground",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}