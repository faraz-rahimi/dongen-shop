"use client";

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
      className="cursor-pointer rounded-full border border-header-control-border bg-header-control-bg px-2.5 py-1.5 text-[clamp(0.7rem,3.1vw,0.9rem)] text-header-control-fg transition-colors hover:border-header-leaf-soft focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-header-control-border sm:px-3.5"
      onClick={toggleTheme}
      type="button"
    >
      <span className="dark:hidden">حالت تاریک</span>
      <span className="hidden dark:inline">حالت روشن</span>
    </button>
  );
}
