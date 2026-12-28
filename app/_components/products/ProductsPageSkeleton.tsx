import { ProductCardSkeleton } from "./ProductCardSkeleton";

const SKELETON_SECTIONS = Array.from({ length: 2 }, (_, index) => index);
const SKELETON_CARDS = Array.from({ length: 8 }, (_, index) => index);

export function ProductsPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه محصولات"
      className="mx-auto max-w-6xl animate-pulse px-4 py-8 sm:px-5 sm:py-12"
      role="status"
    >
      <div className="mb-8 flex flex-col items-start gap-2 sm:mb-12 sm:gap-3">
        <div className="h-4 w-28 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-5 sm:w-32" />
        <div className="h-9 w-52 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-10 sm:w-64" />
        <div className="flex w-full flex-col gap-2 pt-1">
          <div className="h-3.5 w-full max-w-md rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
          <div className="h-3.5 w-2/3 max-w-sm rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
        </div>
      </div>

      <div className="flex flex-col gap-10 sm:gap-14">
        {SKELETON_SECTIONS.map((sectionIndex) => (
          <div key={sectionIndex}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 sm:mb-6 sm:gap-3">
              <div className="flex flex-col gap-2">
                <div className="h-7 w-28 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-8 sm:w-32" />
                <div className="h-3 w-24 rounded-full bg-emerald-50 dark:bg-emerald-900/30" />
              </div>
              <div className="h-6 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
            </div>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {SKELETON_CARDS.map((cardIndex) => (
                <ProductCardSkeleton key={cardIndex} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">در حال بارگذاری...</span>
    </div>
  );
}
