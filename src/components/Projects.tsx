import { projects } from "@/data/projects";
import { layout, tag, typography } from "@/styles/theme";

export default function Projects() {
  return (
    <section id="projects" className={layout.section}>
      <div className={layout.containerWide}>
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div>
            <p className={typography.label}>Engineering</p>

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
          {projects.map((project) => (
            <article
              key={project.title}
              className="border border-border bg-card p-6 transition hover:bg-surface"
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-extrabold tracking-tight text-foreground hover:underline"
              >
                {project.title}
              </a>

              <p className={`mt-3 ${typography.body}`}>
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className={tag.base}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                <span>{project.language}</span>
                <span>★ {project.stars ?? 0}</span>
                <span>⑂ {project.forks ?? 0}</span>
                {project.version && <span>{project.version}</span>}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-light">
          Live from GitHub style layout
        </p>
      </div>
    </section>
  );
}