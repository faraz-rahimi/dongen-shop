export function HeaderSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="relative border-b border-header-edge bg-linear-to-b from-header-bg to-header-bg-deep"
    >
      <div className="grid animate-pulse grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <div className="col-start-1 row-start-1 h-6 w-24 rounded-full bg-header-leaf-soft/60 sm:h-7 sm:w-32" />

        <div className="hidden md:col-span-1 md:col-start-2 md:row-start-1 md:mx-auto md:block md:w-full md:max-w-xl">
          <div className="h-11 w-full rounded-full bg-header-control-bg" />
        </div>

        <div className="col-start-2 row-start-1 flex items-center justify-end gap-2 md:col-start-3 md:row-start-1 md:gap-3">
          <div className="h-4 w-10 rounded-full bg-header-leaf-soft/50 sm:h-5 sm:w-12" />
          <div className="hidden h-11 w-20 rounded-full bg-header-control-bg md:block md:w-24" />
          <div className="hidden h-11 w-11 shrink-0 rounded-full bg-header-control-bg md:block" />
        </div>
      </div>
    </header>
  );
}
