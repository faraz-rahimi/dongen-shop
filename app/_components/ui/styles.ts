// Shared styling tokens keep buttons, panels and skeletons consistent.
export const buttonSizeClass =
  "inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[clamp(0.78rem,3.2vw,0.9rem)] font-bold leading-none no-underline transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export const primaryButtonClass = `${buttonSizeClass} bg-emerald-800 text-white shadow-sm shadow-emerald-900/20 hover:bg-emerald-700 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400`;

export const iconButtonClass =
  "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-emerald-900/15 bg-white text-[clamp(1rem,4.5vw,1.15rem)] leading-none text-emerald-800 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-white/15 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900/60 dark:focus-visible:outline-emerald-400";

export const headerIconButtonClass =
  "relative inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-header-control-border bg-header-control-bg text-header-control-fg no-underline transition-colors hover:border-header-leaf-soft hover:bg-header-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-control-border";

export const surfaceClass =
  "border border-emerald-900/10 bg-white shadow-sm shadow-emerald-900/5 dark:border-white/10 dark:bg-emerald-950/60 dark:shadow-black/20";

export const skeletonStrongClass = "bg-emerald-100 dark:bg-emerald-900/60";
export const skeletonSoftClass = "bg-emerald-50 dark:bg-emerald-900/30";

export const rangeInputClass =
  "pointer-events-none absolute inset-0 h-5 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-emerald-700 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-md [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-700 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md dark:[&::-moz-range-thumb]:border-emerald-400 dark:[&::-moz-range-thumb]:bg-emerald-950 dark:[&::-webkit-slider-thumb]:border-emerald-400 dark:[&::-webkit-slider-thumb]:bg-emerald-950";
