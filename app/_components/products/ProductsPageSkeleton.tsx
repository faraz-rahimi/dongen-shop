import { skeletonSoftClass, skeletonStrongClass, surfaceClass } from "../ui/styles";

import { ProductCardSkeleton } from "./ProductCardSkeleton";

const SKELETON_SECTIONS = Array.from({ length: 2 }, (_, index) => index);
const SKELETON_CARDS = Array.from({ length: 8 }, (_, index) => index);

export function ProductsPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه محصولات"
      className="mx-auto w-full max-w-[1600px] animate-pulse px-3 py-6 sm:px-4 sm:py-8"
      role="status"
    >
      <div className="mb-6 flex flex-col items-start gap-1.5 sm:mb-8 sm:gap-2">
        <div className={`h-4 w-28 rounded-full ${skeletonStrongClass} sm:h-5 sm:w-32`} />
        <div className={`h-9 w-52 rounded-xl ${skeletonStrongClass} sm:h-10 sm:w-64`} />
        <div className="flex w-full flex-col gap-2 pt-1">
          <div className={`h-3.5 w-full max-w-md rounded-full ${skeletonSoftClass}`} />
          <div className={`h-3.5 w-2/3 max-w-sm rounded-full ${skeletonSoftClass}`} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-5">
        <div className={`rounded-2xl ${surfaceClass} p-3 sm:p-4`}>
          <div className="flex items-center justify-between gap-2 px-1 py-1.5">
            <div className="flex items-center gap-2">
              <div className={`h-5 w-24 rounded-lg ${skeletonStrongClass}`} />
              <div className={`h-5 w-10 rounded-full ${skeletonSoftClass}`} />
            </div>
            <div className={`h-4 w-4 rounded-full ${skeletonStrongClass}`} />
          </div>
          <div className="mt-3 border-t border-emerald-900/10 pt-3 dark:border-white/10">
            <div className="flex items-center justify-between gap-2 px-1 py-1.5">
              <div className={`h-5 w-24 rounded-lg ${skeletonStrongClass}`} />
              <div className={`h-4 w-4 rounded-full ${skeletonStrongClass}`} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 sm:gap-10">
          {SKELETON_SECTIONS.map((sectionIndex) => (
            <div key={sectionIndex}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5 sm:gap-3">
                <div className="flex flex-col gap-2">
                  <div className={`h-7 w-28 rounded-xl ${skeletonStrongClass} sm:h-8 sm:w-32`} />
                  <div className={`h-3 w-24 rounded-full ${skeletonSoftClass}`} />
                </div>
                <div className={`h-6 w-16 rounded-full ${skeletonStrongClass}`} />
              </div>

              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {SKELETON_CARDS.map((cardIndex) => (
                  <ProductCardSkeleton key={cardIndex} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">در حال بارگذاری...</span>
    </div>
  );
}
