import { skeletonSoftClass, skeletonStrongClass, surfaceClass } from "../ui/styles";

export function ProductCardSkeleton() {
  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl ${surfaceClass} sm:rounded-3xl`}>
      <div className="m-1.5 aspect-[4/3] rounded-xl bg-neutral-200 min-[420px]:aspect-square dark:bg-neutral-800 sm:m-2 sm:rounded-2xl" />
      <div className="flex flex-col gap-2 p-3 pt-1.5 sm:gap-3 sm:p-4 sm:pt-2">
        <div className={`h-3 w-16 rounded-full ${skeletonStrongClass}`} />
        <div className={`h-5 w-3/4 rounded-full ${skeletonStrongClass}`} />
        <div className={`h-3 w-full rounded-full ${skeletonSoftClass}`} />
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-3">
          <div className={`h-5 w-24 rounded-full ${skeletonStrongClass}`} />
          <div className={`h-11 w-full rounded-full ${skeletonStrongClass} sm:w-28`} />
        </div>
      </div>
    </div>
  );
}
