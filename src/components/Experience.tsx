import { experience } from "@/data/experience";
import { card, layout, tag, typography } from "@/styles/theme";

const focusCards = [
  {
    title: "Technical Core Focus",
    text: "Full-stack development, data-driven tools, automation logic, database design, and practical business systems.",
  },
  {
    title: "Project Direction",
    text: "Building useful software that improves workflow efficiency, reduces manual planning, and makes data easier to use.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className={layout.section}>
      <div className={`${layout.containerWide} grid gap-16 lg:grid-cols-[360px_1fr]`}>
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <p className={typography.label}>Professional Timeline</p>

          <h2 className={typography.heading}>
            Building systems from real problems to working products.
          </h2>

          <p className={`mt-8 ${typography.body}`}>
            My experience connects full-stack development, data science,
            automation, and student support. I focus on building tools that are
            practical, clean, and useful for real users.
          </p>

          <div className="mt-10 space-y-4">
            {focusCards.map((item) => (
              <div key={item.title} className={`${card.soft} p-6`}>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-foreground text-xs font-bold text-background">
                    ✦
                  </div>

                  <div>
                    <h3 className="font-mono text-sm font-extrabold uppercase tracking-[0.15em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <div className="relative border-l border-border pl-10">
          <div className="space-y-20">
            {experience.map((item) => (
              <article key={`${item.role}-${item.company}`} className="relative">
                <div className="absolute -left-11.75 top-1 flex h-4 w-4 items-center justify-center border border-border bg-background">
                  <div className="h-1.5 w-1.5 bg-foreground" />
                </div>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-2xl font-extrabold uppercase tracking-tight text-foreground">
                      {item.role}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted">
                      <span className="text-foreground">{item.company}</span>
                      <span>•</span>
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <div className="w-fit border border-border bg-card px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted">
                    {item.date}
                  </div>
                </div>

                <p className={`mt-7 max-w-4xl ${typography.body}`}>
                  {item.description}
                </p>

                <ul className="mt-6 grid gap-3 text-sm leading-7 text-muted md:grid-cols-2">
                  {item.points.map((point) => (
                    <li key={point} className="border-l border-border pl-4">
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5">
                  {item.tech.map((tech) => (
                    <span key={tech} className={tag.base}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
