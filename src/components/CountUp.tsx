"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1000;

// Shows `text` with every number in it counting up from 0 the first time it
// scrolls into view. The server HTML has the final text, screen readers get
// the final text, and each number reserves its final width so nothing shifts.
export default function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !/\d/.test(text) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    setProgress(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text]);

  const parts = text.split(/(\d[\d,]*(?:\.\d+)?)/);

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden={true}>
        {parts.map((part, index) => {
          if (index % 2 === 0) return part;
          const target = Number(part.replace(/,/g, ""));
          const decimals = part.split(".")[1]?.length ?? 0;
          const value = target * progress;
          const shown = decimals
            ? value.toFixed(decimals)
            : part.includes(",")
              ? Math.round(value).toLocaleString("en-US")
              : String(Math.round(value));
          return (
            <span key={index} className="relative inline-block">
              <span className="invisible">{part}</span>
              <span className="absolute inset-y-0 right-0">{shown}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
