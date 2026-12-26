export function HeaderSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="relative flex min-h-16 items-center justify-between gap-2 border-b border-header-edge bg-linear-to-b from-header-bg to-header-bg-deep px-3 py-2.5 sm:min-h-19 sm:gap-4 sm:px-5 sm:py-3"
    >
      <div className="h-6 w-24 animate-pulse rounded-full bg-header-leaf-soft/60 sm:h-7 sm:w-32" />
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="h-4 w-10 animate-pulse rounded-full bg-header-leaf-soft/50 sm:h-5 sm:w-12" />
        <div className="h-8 w-20 animate-pulse rounded-full bg-header-control-bg sm:h-9 sm:w-24" />
      </div>
    </header>
  );
}
