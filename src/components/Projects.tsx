import RichText from "@/components/RichText";
import { projects } from "@/data/projects";
import { layout, tag, typography } from "@/styles/theme";

// GitHub's language colors
const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
};

export default function Projects() {
  return (
    <section id="projects" className={layout.section}>
      <div className={layout.containerWide}>
        <div
          data-reveal
          className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className={typography.label}><span aria-hidden={true} className="label-star">✦</span>Selected Work</p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Projects.
            </h2>
          </div>

          <a
            href="https://github.com/hanle25"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light hover:text-foreground"
          >
            View All Repositories →
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
              className="group border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface"
            >
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-extrabold tracking-tight text-foreground hover:underline"
                >
                  {project.title}
                  <span
                    aria-hidden={true}
                    className="ml-2 inline-block -translate-x-1 text-accent opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                </a>
              ) : (
                <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                  {project.title}
                </h3>
              )}

              <p className={`mt-3 ${typography.body}`}>
                <RichText text={project.description} />
              </p>

              <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.15em] text-foreground">
                <RichText text={project.result} />
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item, tagIndex) => (
                  <span
                    key={item}
                    className={`${tag.base} transition-colors duration-300 group-hover:border-accent group-hover:text-foreground`}
                    style={{ transitionDelay: `${tagIndex * 60}ms` }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                {project.language.split(" / ").map((language) => (
                  <span key={language} className="flex items-center gap-2">
                    <span
                      aria-hidden={true}
                      className="h-2.5 w-2.5"
                      style={{
                        backgroundColor: languageColors[language] ?? "#8b8b8b",
                      }}
                    />
                    {language}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}