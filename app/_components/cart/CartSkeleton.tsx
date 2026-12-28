import {
  skeletonSoftClass,
  skeletonStrongClass,
  surfaceClass,
} from "../ui/styles";

const SKELETON_ITEMS = Array.from({ length: 3 }, (_, index) => index);

export function CartSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری سبد خرید"
      className="mx-auto w-full max-w-6xl animate-pulse px-3 py-6 sm:px-4 sm:py-8"
      role="status"
    >
      <div className="mb-6 flex flex-col items-start gap-1.5 sm:mb-8 sm:gap-2">
        <div className={`h-4 w-28 rounded-full ${skeletonStrongClass}`} />
        <div className={`h-9 w-40 rounded-xl ${skeletonStrongClass} sm:h-10 sm:w-48`} />
        <div className={`h-3.5 w-56 max-w-full rounded-full ${skeletonSoftClass}`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-5">
        <div className="flex flex-col gap-3 sm:gap-4">
          {SKELETON_ITEMS.map((index) => (
            <div
              className={`rounded-2xl ${surfaceClass} p-3 sm:rounded-3xl sm:p-4`}
              key={index}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="aspect-square w-20 shrink-0 rounded-xl bg-neutral-200 dark:bg-neutral-800 sm:w-24 sm:rounded-2xl md:w-28" />

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-1 flex-col gap-2">
                      <div className={`h-3 w-14 rounded-full ${skeletonStrongClass}`} />
                      <div className={`h-5 w-2/3 rounded-full ${skeletonStrongClass}`} />
                      <div className={`hidden h-3 w-full rounded-full ${skeletonSoftClass} sm:block`} />
                    </div>
                    <div className={`h-9 w-9 shrink-0 rounded-full ${skeletonSoftClass}`} />
                  </div>

                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
                    <div className="flex flex-col gap-2">
                      <div className={`h-3 w-28 rounded-full ${skeletonSoftClass}`} />
                      <div className={`h-5 w-24 rounded-full ${skeletonStrongClass}`} />
                    </div>
                    <div className={`h-11 w-full rounded-full ${skeletonStrongClass} sm:w-28`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`rounded-2xl ${surfaceClass} p-4 sm:rounded-3xl sm:p-5`}>
          <div className={`h-6 w-32 rounded-full ${skeletonStrongClass}`} />

          <div className="mt-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className={`h-3.5 w-24 rounded-full ${skeletonSoftClass}`} />
              <div className={`h-3.5 w-16 rounded-full ${skeletonStrongClass}`} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className={`h-3.5 w-20 rounded-full ${skeletonSoftClass}`} />
              <div className={`h-3.5 w-14 rounded-full ${skeletonStrongClass}`} />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-emerald-900/10 pt-4 dark:border-white/10">
              <div className={`h-4 w-16 rounded-full ${skeletonStrongClass}`} />
              <div className={`h-6 w-28 rounded-full ${skeletonStrongClass}`} />
            </div>
          </div>

          <div className={`mt-4 h-10 w-full rounded-xl ${skeletonSoftClass}`} />
          <div className={`mt-4 h-11 w-full rounded-full ${skeletonStrongClass}`} />
        </div>
      </div>

      <span className="sr-only">در حال بارگذاری...</span>
    </div>
  );
}
