"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type NavLink = { label: string; href: string };

// Home-page sections in order. Sections without a menu link (Tech Stack,
// Photography) map to null so the bar hides instead of pointing elsewhere.
const sectionLink: [string, string | null][] = [
  ["profile", "/#profile"],
  ["projects", "/#projects"],
  ["experience", "/#experience"],
  ["skills", null],
  ["photography", null],
  ["contact", "/contact"],
];

// Desktop menu links with a yellow bar that slides under the link for the
// section currently in view (or under Contact on the /contact page).
export default function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [sectionActive, setSectionActive] = useState<string | null>(null);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Off the home page only the /contact page has a link to light up.
  const active = isHome
    ? sectionActive
    : pathname === "/contact"
      ? "/contact"
      : null;

  // On the home page, follow the section in view.
  useEffect(() => {
    if (!isHome) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: string | null = null;
      for (const [id, href] of sectionLink) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= line && rect.bottom > line) current = href;
      }
      setSectionActive(atBottom ? "/contact" : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isHome]);

  // Where the bar sits.
  useEffect(() => {
    const measure = () => {
      const link = active ? linkRefs.current[active] : null;
      if (link) setBar({ left: link.offsetLeft, width: link.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <div className="relative hidden items-center gap-8 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light md:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          ref={(element) => {
            linkRefs.current[link.href] = element;
          }}
          aria-current={active === link.href ? "location" : undefined}
          className={`transition hover:text-foreground ${
            active === link.href ? "text-foreground" : ""
          }`}
        >
          {link.label}
        </Link>
      ))}

      <span
        aria-hidden={true}
        className="nav-bar absolute -bottom-2 left-0 h-0.5 bg-accent"
        style={{
          width: bar.width,
          transform: `translateX(${bar.left}px)`,
          opacity: active ? 1 : 0,
        }}
      />
    </div>
  );
}
