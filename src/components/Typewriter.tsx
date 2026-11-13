"use client";

import { useEffect, useRef, useState } from "react";

type Line = {
  text: string;
  className?: string;
  // Typed letter by letter; otherwise the line appears all at once.
  typed?: boolean;
};

type Props = {
  lines: Line[];
  startOn: "load" | "view";
  className?: string;
  speed?: number;
};

// Types out lines in order. The server HTML has the full text, and the
// untyped part stays in place (transparent) so the layout never shifts and
// screen readers always get the whole text. The cursor hides when done.
export default function Typewriter({
  lines,
  startOn,
  className,
  speed = 40,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(() => lines.map((l) => l.text.length));
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let timer = 0;
    let line = 0;
    let char = 0;
    const counts = lines.map(() => 0);
    setShown([...counts]);

    const step = () => {
      if (line >= lines.length) {
        setTyping(false);
        return;
      }
      const { text, typed } = lines[line];
      if (typed) {
        char += 1;
        counts[line] = char;
        setShown([...counts]);
        if (char < text.length) {
          timer = window.setTimeout(step, speed);
          return;
        }
      } else {
        counts[line] = text.length;
        setShown([...counts]);
      }
      line += 1;
      char = 0;
      timer = window.setTimeout(step, typed ? 300 : 400);
    };

    const start = () => {
      setTyping(true);
      timer = window.setTimeout(step, 300);
    };

    let observer: IntersectionObserver | undefined;
    if (startOn === "load") {
      start();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          start();
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      observer.observe(element);
    }

    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, [lines, startOn, speed]);

  const current = typing ? shown.findIndex((n, i) => n < lines[i].text.length) : -1;

  return (
    <div ref={ref} className={className}>
      {lines.map((line, index) => (
        <p key={index} className={line.className}>
          {line.text.slice(0, shown[index])}
          {index === current && line.typed && (
            <span className="relative">
              <span
                aria-hidden={true}
                className="type-cursor absolute left-0 top-1/2 h-[1.1em] w-[0.55em] -translate-y-1/2 bg-accent"
              />
            </span>
          )}
          <span className="opacity-0">{line.text.slice(shown[index])}</span>
        </p>
      ))}
    </div>
  );
}
