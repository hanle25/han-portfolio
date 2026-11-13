import { skills } from "@/data/skills";
import { layout, typography } from "@/styles/theme";

export default function Toolkit() {
  return (
    <section id="skills" className={layout.section}>
      <div className={layout.containerWide}>
        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <div data-reveal>
            <p className={typography.label}><span aria-hidden={true} className="label-star">✦</span>Toolkit</p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Tech Stack.
            </h2>

            <p className={`mt-5 ${typography.body}`}>
              The tools I use most, with machine learning first.
            </p>
          </div>

          <div className="border border-border">
            {skills.map((group, index) => (
              <div
                key={group.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                className="grid gap-4 border-b border-border p-5 last:border-b-0 md:grid-cols-[180px_1fr]"
              >
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
                  {group.title}
                </h3>

                <p className="text-base font-semibold leading-8 text-foreground">
                  {group.items.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}