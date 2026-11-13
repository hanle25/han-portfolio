"use client";

import { useEffect } from "react";

// Adds scroll motion without hiding anything from the server HTML:
// - [data-reveal] elements fade up once when they scroll into view.
// - [data-node] timeline entries light up once they reach mid-screen.
// - [data-timeline] gets --timeline-progress (0 to 1) from scroll position.
// Reveal is skipped when the visitor prefers reduced motion.
export default function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observers: IntersectionObserver[] = [];
    const watch = (
      selector: string,
      className: string,
      rootMargin: string,
    ) => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add(className);
              observer.unobserve(entry.target);
            }
          }
        },
        { rootMargin },
      );
      document
        .querySelectorAll(selector)
        .forEach((element) => observer.observe(element));
      observers.push(observer);
    };

    if (!reduceMotion) {
      root.classList.add("js-motion");
      watch("[data-reveal]", "is-visible", "0px 0px -10% 0px");
    }
    watch("[data-node]", "is-active", "0px 0px -50% 0px");

    const timelines = document.querySelectorAll<HTMLElement>("[data-timeline]");
    let frame = 0;
    const updateTimelines = () => {
      frame = 0;
      timelines.forEach((timeline) => {
        const rect = timeline.getBoundingClientRect();
        const progress = (window.innerHeight / 2 - rect.top) / rect.height;
        timeline.style.setProperty(
          "--timeline-progress",
          String(Math.min(1, Math.max(0, progress))),
        );
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateTimelines);
    };
    updateTimelines();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("js-motion");
    };
  }, []);

  return null;
}
