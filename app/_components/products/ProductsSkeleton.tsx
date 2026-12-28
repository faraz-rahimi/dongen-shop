import { ProductCardSkeleton } from "./ProductCardSkeleton";

const SKELETON_CARDS = Array.from({ length: 6 }, (_, index) => index);

export function ProductsSkeleton() {
  return (
    <section aria-hidden="true" className="bg-background pb-14 sm:pb-20">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="mb-5 flex items-end justify-between gap-3 px-4 sm:mb-7 sm:px-5">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <div className="h-3.5 w-32 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-4 sm:w-36" />
            <div className="h-7 w-48 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 sm:h-8 sm:w-56" />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-10 sm:w-10" />
            <div className="h-9 w-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 sm:h-10 sm:w-10" />
          </div>
        </div>

        <div className="flex gap-4 overflow-hidden px-4 pb-4 sm:gap-6 sm:px-5">
          {SKELETON_CARDS.map((index) => (
            <div
              className="w-[65%] shrink-0 min-[420px]:w-[46%] sm:w-[42%] md:w-[31%] lg:w-[26%]"
              key={index}
            >
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
