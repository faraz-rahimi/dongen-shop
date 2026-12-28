export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-sm shadow-emerald-900/5 dark:border-white/10 dark:bg-emerald-950/60 dark:shadow-black/20 sm:rounded-3xl">
      <div className="m-1.5 aspect-[4/3] rounded-xl bg-neutral-200 min-[420px]:aspect-square dark:bg-neutral-800 sm:m-2 sm:rounded-2xl" />
      <div className="flex flex-col gap-2 p-3 pt-1.5 sm:gap-3 sm:p-4 sm:pt-2">
        <div className="h-3 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
        <div className="h-5 w-3/4 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-full rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
          <div className="h-3 w-2/3 rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
        </div>
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-3">
          <div className="h-5 w-24 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
          <div className="h-9 w-full rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:w-28" />
        </div>
      </div>
    </div>
  );
}
