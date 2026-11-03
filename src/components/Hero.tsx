import { button, layout, typography } from "@/styles/theme";

export default function Hero() {
  return (
    <section className={`${layout.containerWide} grid min-h-[calc(100vh-80px)] items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_0.8fr]`}>
      <div>
        <p className={typography.label}>Hi, I&apos;m</p>

        <h1 className="mt-5 text-6xl font-extrabold tracking-tight text-foreground md:text-8xl">
          Han Le
        </h1>

        <h2 className="mt-6 text-2xl font-semibold text-foreground md:text-3xl">
          Full-Stack Developer & Data Science Student
        </h2>

        <p className={`mt-6 max-w-2xl ${typography.bodyLarge}`}>
          I build clean, practical software solutions using React, Flask,
          Python, SQL, and data-driven design. My work focuses on improving
          business workflows and turning complex problems into simple
          applications.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#projects" className={button.primary}>
            View Projects
          </a>

          <a href="#contact" className={button.secondary}>
            Contact Me
          </a>
        </div>

        <div className="mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["70%", "Assignment Time Reduced"],
            ["95%", "ML Model Accuracy"],
            ["3+", "Featured Projects"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="border border-border bg-card p-5"
            >
              <h3 className="text-3xl font-extrabold text-foreground">
                {number}
              </h3>
              <p className="mt-2 text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="grid h-[420px] w-full max-w-sm place-items-center border border-border bg-surface text-7xl font-extrabold text-foreground">
          HL
        </div>
      </div>
    </section>
  );
}
