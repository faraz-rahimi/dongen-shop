// Shared styling tokens keep buttons, panels and skeletons consistent.
export const buttonSizeClass =
  "inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[clamp(0.78rem,3.2vw,0.9rem)] font-bold leading-none no-underline transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export const primaryButtonClass = `${buttonSizeClass} bg-emerald-800 text-white shadow-sm shadow-emerald-900/20 hover:bg-emerald-700 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400`;

export const iconButtonClass =
  "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-emerald-900/15 bg-white text-[clamp(1rem,4.5vw,1.15rem)] leading-none text-emerald-800 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-white/15 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900/60 dark:focus-visible:outline-emerald-400";

export const surfaceClass =
  "border border-emerald-900/10 bg-white shadow-sm shadow-emerald-900/5 dark:border-white/10 dark:bg-emerald-950/60 dark:shadow-black/20";

export const skeletonStrongClass = "bg-emerald-100 dark:bg-emerald-900/60";
export const skeletonSoftClass = "bg-emerald-50 dark:bg-emerald-900/30";
