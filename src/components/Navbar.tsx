import Link from "next/link";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Profile", href: "/#profile" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <MobileMenu links={navLinks} />

          <Link
            href="/"
            className="font-mono text-sm font-extrabold uppercase tracking-[0.25em] text-foreground"
          >
            HANLE.DEV
          </Link>
        </div>

        <div className="hidden items-center gap-8 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
