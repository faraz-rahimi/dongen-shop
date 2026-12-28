"use client";

import { buttonSizeClass } from "../ui/styles";

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions).
    }
  }

  return (
    <button
      aria-label="تغییر حالت روشن و تاریک"
      className={`${buttonSizeClass} border border-header-control-border bg-header-control-bg text-header-control-fg hover:border-header-leaf-soft focus-visible:outline-solid focus-visible:outline-header-control-border`}
      onClick={toggleTheme}
      type="button"
    >
      <span className="dark:hidden">حالت تاریک</span>
      <span className="hidden dark:inline">حالت روشن</span>
    </button>
  );
}
