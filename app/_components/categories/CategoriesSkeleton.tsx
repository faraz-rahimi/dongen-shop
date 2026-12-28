const SKELETON_CATEGORIES = Array.from({ length: 5 }, (_, index) => index);

export function CategoriesSkeleton() {
  return (
    <section aria-hidden="true" className="bg-background pb-10 pt-2 sm:pb-14 sm:pt-4">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="mb-5 flex flex-col gap-2.5 px-4 sm:mb-6 sm:gap-3 sm:px-5">
          <div className="h-3.5 w-32 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-4 sm:w-36" />
          <div className="h-7 w-32 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-8 sm:w-40" />
        </div>

        <div className="flex gap-3 overflow-hidden px-4 pb-3 sm:grid sm:grid-cols-5 sm:gap-4 sm:px-5 sm:pb-0">
          {SKELETON_CATEGORIES.map((index) => (
            <div
              className="flex w-[42%] shrink-0 flex-col items-center gap-2 rounded-2xl border border-emerald-900/10 bg-white px-3 py-4 shadow-sm shadow-emerald-900/5 dark:border-white/10 dark:bg-emerald-950/60 dark:shadow-black/20 min-[420px]:w-[30%] sm:w-auto sm:gap-2.5 sm:rounded-3xl sm:px-4 sm:py-5"
              key={index}
            >
              <div className="h-11 w-11 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-12 sm:w-12" />
              <div className="h-4 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
              <div className="h-3 w-16 rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
