import { skeletonSoftClass, skeletonStrongClass, surfaceClass } from "../ui/styles";

import { ProductCardSkeleton } from "./ProductCardSkeleton";

const SKELETON_RELATED = Array.from({ length: 6 }, (_, index) => index);

export function ProductDetailSkeleton() {
  return (
    <>
      <main className="flex-1 bg-background pb-44 md:pb-36">
        <div
          aria-busy="true"
          aria-label="در حال بارگذاری جزئیات محصول"
          className="mx-auto w-full max-w-6xl animate-pulse px-3 py-6 sm:px-4 sm:py-8"
          role="status"
        >
          <div className={`mb-3 h-4 w-40 rounded-full ${skeletonSoftClass}`} />

          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:gap-4">
            <div className="aspect-square max-h-[560px] w-full rounded-3xl bg-neutral-200 dark:bg-neutral-800" />

            <div className={`rounded-3xl ${surfaceClass} p-3 sm:p-4`}>
              <div className="flex flex-wrap items-center gap-2">
                <div className={`h-6 w-20 rounded-full ${skeletonStrongClass}`} />
                <div className={`h-6 w-24 rounded-full ${skeletonSoftClass}`} />
              </div>
              <div className={`mt-3 h-8 w-2/3 rounded-xl ${skeletonStrongClass}`} />
              <div className="mt-3 flex flex-col gap-2">
                <div className={`h-4 w-full rounded-full ${skeletonSoftClass}`} />
                <div className={`h-4 w-4/5 rounded-full ${skeletonSoftClass}`} />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-emerald-900/10 pt-3 dark:border-white/10 min-[420px]:grid-cols-2 sm:gap-3">
                {[0, 1].map((item) => (
                  <div
                    className="rounded-2xl bg-background px-3 py-2.5"
                    key={item}
                  >
                    <div className={`h-3 w-16 rounded-full ${skeletonSoftClass}`} />
                    <div className={`mt-2 h-4 w-24 rounded-full ${skeletonStrongClass}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8">
            <div className="mb-3 flex items-end justify-between gap-3 sm:mb-4">
              <div className="flex flex-col gap-2">
                <div className={`h-3.5 w-24 rounded-full ${skeletonStrongClass}`} />
                <div className={`h-8 w-40 rounded-xl ${skeletonStrongClass}`} />
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <div className={`h-11 w-11 rounded-full ${skeletonStrongClass}`} />
                <div className={`h-11 w-11 rounded-full ${skeletonStrongClass}`} />
              </div>
            </div>

            <div className="flex gap-4 overflow-hidden pb-3 sm:gap-5 sm:pb-4">
              {SKELETON_RELATED.map((index) => (
                <div
                  className="w-[72%] shrink-0 min-[420px]:w-[52%] sm:w-[42%] md:w-[32%] lg:w-[27%] xl:w-[24%]"
                  key={index}
                >
                  <ProductCardSkeleton />
                </div>
              ))}
            </div>
          </div>

          <span className="sr-only">در حال بارگذاری...</span>
        </div>
      </main>

      <div
        aria-hidden="true"
        className="fixed inset-x-0 bottom-[calc(var(--mobile-bottom-nav-height)+env(safe-area-inset-bottom))] z-50 animate-pulse border-t border-emerald-900/10 bg-white/95 shadow-[0_-6px_28px_rgba(6,78,59,0.16)] backdrop-blur md:bottom-0 dark:border-white/10 dark:bg-emerald-950/95 dark:shadow-black/50"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-3 pb-2.5 pt-2.5 sm:gap-5 sm:px-4 sm:pt-3 md:pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <div className={`h-6 w-28 shrink-0 rounded-full ${skeletonStrongClass}`} />
          <div className={`h-12 min-w-0 flex-1 rounded-lg ${skeletonStrongClass} sm:max-w-md`} />
        </div>
      </div>
    </>
  );
}
