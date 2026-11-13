"use client";

import { useEffect } from "react";

// Shifts the hero star layers a few pixels toward the mouse for a sense of
// depth. Sets --star-x / --star-y (-1 to 1) on the hero; the CSS turns them
// into a small offset per layer. Desktop mouse only, and off for reduced
// motion.
export default function StarParallax() {
  useEffect(() => {
    const hero = document.getElementById("profile");
    if (
      !hero ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      hero.style.setProperty("--star-x", x.toFixed(3));
      hero.style.setProperty("--star-y", y.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (event: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      schedule();
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      schedule();
    };

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
