"use client";

import { buttonSizeClass, headerIconButtonClass } from "../ui/styles";

export function ThemeToggle({ iconOnly = false }: { iconOnly?: boolean }) {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions).
    }
  }

  if (iconOnly) {
    return (
      <button
        aria-label="تغییر حالت روشن و تاریک"
        className={headerIconButtonClass}
        onClick={toggleTheme}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5 dark:hidden"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
        </svg>
        <svg
          aria-hidden="true"
          className="hidden h-5 w-5 dark:block"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
      </button>
    );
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
