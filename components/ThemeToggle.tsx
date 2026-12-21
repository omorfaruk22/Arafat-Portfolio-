"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Props = { className?: string };

export default function ThemeToggle({ className = "" }: Props) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:border-electric-400 hover:text-electric-600 dark:border-navy-600 dark:bg-navy-800 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300 ${className}`}
    >
      {mounted ? (
        dark ? (
          <Sun className="h-[18px] w-[18px]" />
        ) : (
          <Moon className="h-[18px] w-[18px]" />
        )
      ) : (
        <span aria-hidden className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
