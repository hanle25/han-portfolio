"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun} from "lucide-react"

// Directions the burst stars fly out to when switching to dark mode.
const burst = [
  { dx: "-14px", dy: "-12px" },
  { dx: "14px", dy: "-12px" },
  { dx: "-12px", dy: "13px" },
  { dx: "13px", dy: "12px" },
];

export default function ThemeToggle() {
  const { setTheme } = useTheme();
  // Bumped on every click so the icon spin and the star burst replay.
  const [spins, setSpins] = useState(0);
  const [bursts, setBursts] = useState(0);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
    setSpins((n) => n + 1);
    if (!isDark) setBursts((n) => n + 1);
  };

  return (
    <button
      type="button"
      className="relative -mr-3 p-3 text-foreground"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <span
        key={spins}
        className={`inline-block ${spins > 0 ? "theme-icon-spin" : ""}`}
      >
        <span className="dark:hidden">
          <Moon size ={16} aria-hidden={true} />
        </span>
        <span className="hidden dark:inline">
          <Sun size={16} aria-hidden={true} />
        </span>
      </span>

      {bursts > 0 &&
        burst.map((star, index) => (
          <span
            key={`${bursts}-${index}`}
            aria-hidden={true}
            className="theme-burst"
            style={
              { "--dx": star.dx, "--dy": star.dy } as React.CSSProperties
            }
          >
            ✦
          </span>
        ))}
    </button>
  );
}
