export function HeroSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه اصلی"
      className="bg-background"
      role="status"
    >
      <div className="mx-auto grid max-w-6xl animate-pulse grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-5 sm:py-14 md:grid-cols-2 md:gap-14 md:py-24">
        <div className="flex flex-col items-start gap-5 sm:gap-6">
          <div className="h-7 w-36 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-8 sm:w-44" />
          <div className="flex w-full flex-col gap-3">
            <div className="h-9 w-11/12 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-11" />
            <div className="h-9 w-3/4 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-11" />
          </div>
          <div className="flex w-full flex-col gap-3">
            <div className="h-3.5 w-full rounded-full bg-emerald-50 dark:bg-emerald-900/30 sm:h-4" />
            <div className="h-3.5 w-11/12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 sm:h-4" />
            <div className="h-3.5 w-2/3 rounded-full bg-emerald-50 dark:bg-emerald-900/30 sm:h-4" />
          </div>
          <div className="h-11 w-full rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-12 sm:w-40" />
        </div>

        <div className="mx-auto w-full max-w-[18rem] sm:max-w-sm md:max-w-md">
          <div className="aspect-square w-full rounded-[2rem] bg-linear-to-br from-emerald-50 via-lime-50 to-amber-50 shadow-inner dark:from-emerald-950 dark:via-emerald-900/60 dark:to-amber-950/40 sm:rounded-[2.5rem]" />
        </div>
      </div>
      <span className="sr-only">در حال بارگذاری...</span>
    </section>
  );
}
