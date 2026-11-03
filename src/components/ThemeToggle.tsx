"use client";

import { useTheme } from "next-themes";
import { button } from "@/styles/theme";
import { Moon, Sun} from "lucide-react"

export default function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      className={button.nav}
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <span className="dark:hidden">
        <Moon size ={16} aria-hidden={true} />
      </span>
      <span className="hidden dark:inline">
        <Sun size={16} aria-hidden={true} />
      </span>
    </button>
  );
}
