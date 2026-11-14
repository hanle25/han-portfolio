import { layout } from "@/styles/theme";

export default function Footer({ className = "" }: { className?: string }) {
  return (
    <footer
      className={`relative border-t border-border bg-background px-6 py-8 ${className}`}
    >
      <div aria-hidden={true} className="footer-stars" />
      <div
        className={`${layout.containerWide} flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left`}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-light">
          © 2026 Han Le. All rights reserved.
        </p>

        <div className="flex gap-6 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
          <a
            href="https://github.com/hanle25"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            GitHub
          </a>

          <a href="/contact" className="hover:text-foreground">
            Email
          </a>

          <a href="/photography" className="hover:text-foreground">
            Photography
          </a>

          <a
            href="https://www.linkedin.com/in/hanl25"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
