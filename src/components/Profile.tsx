import { button, layout, typography } from "@/styles/theme";

const stats = [
  { value: "95%", label: "MRI tumor classification accuracy" },
  { value: "70%", label: "faster truck assignment" },
  { value: "2027", label: "graduating in May" },
];

export default function Profile() {
  return (
    <section id="profile" className={`${layout.section} bg-crosshair`}>
      <div
        className={`${layout.containerWide} grid gap-6 lg:grid-cols-[1fr_420px]`}
      >
        <div className="border border-border bg-card p-8 md:p-10">
          <p className={typography.label}>
            Seeking ML / Data Science Internships
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground md:text-7xl">
            Hi, I&apos;m <span className="text-accent">Han Le.</span>
          </h1>

          <p className={`mt-8 max-w-3xl ${typography.bodyLarge}`}>
            I&apos;m a Computer Information Systems student at Cal Poly Pomona
            (Data Science minor, graduating May 2027) who builds machine
            learning models and the software around them.
          </p>

          <p className={`mt-5 max-w-3xl ${typography.bodyLarge}`}>
            Right now I&apos;m building an improved brain tumor MRI classifier
            for my capstone. Before that, I built a delivery planning tool that
            cut truck assignment time by 70%.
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

            <a
              href="https://github.com/hanle25"
              target="_blank"
              rel="noopener noreferrer"
              className={button.secondary}
            >
              GitHub
            </a>

            <a href="/contact" className={button.secondary}>
              Contact Me
            </a>
          </div>
        </div>

        <aside className="border border-border bg-card p-5">
          <div className="border border-border bg-surface p-6">
            <p className={typography.label}>By the numbers</p>

            <ul className="mt-4 divide-y divide-border">
              {stats.map((stat) => (
                <li key={stat.value} className="flex items-baseline gap-5 py-4">
                  <span className="w-24 shrink-0 text-4xl font-extrabold tracking-tight text-accent">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted">{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <h2 className="mt-3 text-2xl font-extrabold text-foreground">
              Data Scientist &amp; Developer
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              I turn data into apps and tools people actually use.
            </p>

            <p className="mt-4 text-sm leading-7 text-muted">
              Computer Information Systems major, Data Science minor · Cal Poly
              Pomona · May 2027
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
