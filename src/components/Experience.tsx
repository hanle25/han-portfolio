import RichText, { Metric } from "@/components/RichText";
import { experience } from "@/data/experience";
import { card, layout, tag, typography } from "@/styles/theme";

const focusCards = [
  {
    title: "ML & Data Focus",
    text: "Machine learning with PyTorch and scikit-learn, data analysis with Pandas, and clear visualizations with Matplotlib and Power BI.",
  },
  {
    title: "What I Build",
    text: "Models and data tools that solve real problems, plus the apps and databases that put them in front of users.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className={layout.section}>
      <div className={`${layout.containerWide} grid gap-16 lg:grid-cols-[360px_1fr]`}>
        <aside data-reveal className="lg:sticky lg:top-28 lg:h-fit">
          <p className={typography.label}><span aria-hidden={true} className="label-star">✦</span>Work &amp; Education</p>

          <h2 className={typography.heading}>
            Turning data and real problems into working tools.
          </h2>

          <p className={`mt-8 ${typography.body}`}>
            I&apos;ve built a logistics optimization platform used by dispatch
            staff, designed its database, and helped <Metric value="218" />{" "}
            students learn SQL,
            database design, and Python. Now I&apos;m focused on machine
            learning.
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

        <div data-timeline className="relative border-l border-border pl-10">
          <div
            aria-hidden={true}
            className="timeline-progress absolute -left-px top-0 h-full w-px bg-accent"
          />
          <div className="space-y-20">
            {experience.map((item) => (
              <article
                key={`${item.role}-${item.company}`}
                data-reveal
                data-node
                className="relative"
              >
                <div className="timeline-node absolute -left-11.75 top-1 flex h-4 w-4 items-center justify-center border border-border bg-background">
                  <div className="node-dot h-1.5 w-1.5 bg-foreground" />
                  <span aria-hidden={true} className="node-star">
                    ✦
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <p className={`mb-2 ${typography.label}`}>
                      {item.type === "Education" ? "Education" : "Work"}
                    </p>

                    <h3 className="whitespace-pre-line text-2xl font-extrabold uppercase tracking-tight text-foreground">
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

                <ul
                  className={`mt-7 max-w-4xl list-disc space-y-3 pl-5 ${typography.body}`}
                >
                  {item.points.map((point) => (
                    <li key={point} className="pl-1">
                      <RichText text={point} />
                    </li>
                  ))}
                </ul>

                {item.tech.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5">
                    {item.tech.map((tech) => (
                      <span key={tech} className={tag.base}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
