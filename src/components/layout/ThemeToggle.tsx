"use client";

import { Moon, Sun } from "lucide-react";

// The icon is chosen by CSS from data-theme, so the server-rendered markup is
// already correct and nothing swaps after hydration.
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: theme still switches for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Sun className="size-4 light:hidden" aria-hidden />
      <Moon className="hidden size-4 light:block" aria-hidden />
    </button>
  );
}
