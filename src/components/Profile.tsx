import { Metric } from "@/components/RichText";
import StarParallax from "@/components/StarParallax";
import Typewriter from "@/components/Typewriter";
import { button, layout, typography } from "@/styles/theme";

// Blinking ✦ sparkles in the hero sky: position, size, and their own
// blink timing so they stay out of sync. All sit in open sky (the hero's
// 96px top/bottom padding or 24px side gutters), never behind the glass
// cards, because a bright sparkle behind text drops its contrast below 4.5:1.
const sparkles = [
  { top: "20px", left: "12%", size: 11, duration: "2.2s", delay: "-0.4s" },
  { top: "48px", left: "55%", size: 9, duration: "3.1s", delay: "-1.7s" },
  { top: "30%", left: "calc(100% - 17px)", size: 10, duration: "4.6s", delay: "-2.9s" },
  { top: "64px", left: "33%", size: 10, duration: "2.8s", delay: "-1.1s" },
  { top: "calc(100% - 60px)", left: "88%", size: 13, duration: "3.7s", delay: "-0.2s" },
  { top: "calc(100% - 30px)", left: "20%", size: 10, duration: "5s", delay: "-3.6s" },
  { top: "calc(100% - 45px)", left: "70%", size: 12, duration: "2.5s", delay: "-1.4s" },
  { top: "58%", left: "7px", size: 9, duration: "4.1s", delay: "-2.3s" },
];

export default function Profile() {
  return (
    <section id="profile" className={`${layout.section} bg-stars`}>
      <span aria-hidden={true} className="shooting-star" />
      <span aria-hidden={true} className="shooting-star shooting-star-2" />
      <span aria-hidden={true} className="shooting-star shooting-star-3" />
      <span aria-hidden={true} className="shooting-star shooting-star-4" />
      {sparkles.map((s, index) => (
        <span
          key={index}
          aria-hidden={true}
          className="sparkle"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        >
          ✦
        </span>
      ))}
      <StarParallax />
      <div
        className={`${layout.containerWide} grid gap-6 lg:grid-cols-[1fr_420px]`}
      >
        <div className="glass-card p-8 md:p-10">
          <Typewriter
            startOn="load"
            lines={[
              {
                text: "Seeking Data Science / ML Internships",
                className: typography.label,
                typed: true,
              },
            ]}
          />

          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground md:text-7xl">
            Hi, I&apos;m <span className="text-accent">Han Le.</span>
          </h1>

          <p className={`mt-8 max-w-3xl ${typography.bodyLarge}`}>
            I&apos;m a data science student at Cal Poly Pomona (Computer
            Information Systems major, Data Science minor,{" "}
            <Metric value="3.8" /> GPA, graduating May 2027). I build machine
            learning models and the data systems that put them to use.
          </p>

          <p className={`mt-5 max-w-3xl ${typography.bodyLarge}`}>
            I fine-tuned a brain tumor MRI classifier to{" "}
            <Metric value="95%" /> test accuracy, and shipped an optimization
            tool at a logistics company that cut truck assignment time by{" "}
            <Metric value="70%" />. Now I&apos;m turning the classifier into my
            capstone: a tumor detection pipeline that flags uncertain scans for
            physician review.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/Han_Le_Resume.pdf"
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

            <a
              href="https://www.linkedin.com/in/hanl25"
              target="_blank"
              rel="noopener noreferrer"
              className={button.secondary}
            >
              LinkedIn
            </a>

            <a href="/contact" className={button.secondary}>
              Contact Me
            </a>
          </div>
        </div>

        <aside className="glass-card p-5">
          <div
            className="grid h-90 place-items-center overflow-hidden border border-border bg-surface"
            aria-label="Han Le profile placeholder"
          >
            <span className="font-mono text-7xl font-extrabold tracking-tight text-foreground">
              HL
            </span>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <h2 className="mt-3 text-2xl font-extrabold text-foreground">
              Data Science &amp; Machine Learning
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              I build ML models and the data systems around them.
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
