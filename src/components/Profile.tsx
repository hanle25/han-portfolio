import { button, layout, typography } from "@/styles/theme";

export default function Profile() {
  return (
    <section id="profile" className={layout.section}>
      <div
        className={`${layout.containerWide} grid gap-6 lg:grid-cols-[1fr_420px]`}
      >
        <div className="border border-border bg-card p-8 md:p-10">
          <p className={typography.label}>Introduction</p>

          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground md:text-7xl">
            Hello, my name is Han.
          </h1>

          <p className={`mt-8 max-w-3xl ${typography.bodyLarge}`}>
            My areas of interest include full-stack development, data science,
            automation, and building practical tools that improve real business
            workflows.
          </p>

          <p className={`mt-5 max-w-3xl ${typography.bodyLarge}`}>
            With a detail-oriented focus, I enjoy creating simple but scalable
            solutions that improve efficiency, usability, and data-driven
            decision making.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={button.primary}
            >
              Resume
            </a>

            <a href="/contact" className={button.secondary}>
              Contact Me
            </a>
          </div>
        </div>

        <aside className="border border-border bg-card p-5">
          <div
            className="grid h-90 place-items-center overflow-hidden border border-border bg-surface"
            aria-label="Han Le profile placeholder"
          >
            <span className="font-mono text-7xl font-extrabold tracking-tight text-foreground">
              HL
            </span>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-muted-light">
              Full-Stack Developer
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-foreground">
              Data Science Student
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              Building software with React, Next.js, TypeScript, Python, Flask,
              SQL, and PostgreSQL.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
