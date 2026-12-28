import { skeletonSoftClass, skeletonStrongClass, surfaceClass } from "../ui/styles";

const SKELETON_CATEGORIES = Array.from({ length: 5 }, (_, index) => index);

export function CategoriesSkeleton() {
  return (
    <section aria-hidden="true" className="bg-background pb-10 pt-2 sm:pb-14 sm:pt-4">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="mb-5 flex flex-col gap-2.5 px-4 sm:mb-6 sm:gap-3 sm:px-5">
          <div className={`h-3.5 w-32 rounded-full ${skeletonStrongClass} sm:h-4 sm:w-36`} />
          <div className={`h-7 w-32 rounded-xl ${skeletonStrongClass} sm:h-8 sm:w-40`} />
        </div>

        <div className="flex gap-3 overflow-hidden px-4 pb-3 sm:grid sm:grid-cols-5 sm:gap-4 sm:px-5 sm:pb-0">
          {SKELETON_CATEGORIES.map((index) => (
            <div
              className={`flex w-[42%] shrink-0 flex-col items-center gap-2 rounded-2xl ${surfaceClass} px-3 py-4 min-[420px]:w-[30%] sm:w-auto sm:gap-2.5 sm:rounded-3xl sm:px-4 sm:py-5`}
              key={index}
            >
              <div className={`h-11 w-11 rounded-2xl ${skeletonStrongClass} sm:h-12 sm:w-12`} />
              <div className={`h-4 w-20 rounded-full ${skeletonStrongClass}`} />
              <div className={`h-3 w-16 rounded-full ${skeletonSoftClass}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
