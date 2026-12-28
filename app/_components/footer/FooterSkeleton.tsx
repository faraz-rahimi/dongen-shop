const SKELETON_LINKS = Array.from({ length: 3 }, (_, index) => index);
const SKELETON_CATEGORIES = Array.from({ length: 5 }, (_, index) => index);

export function FooterSkeleton() {
  return (
    <footer
      aria-hidden="true"
      className="mt-6 border-t border-header-edge bg-linear-to-b from-header-bg to-header-bg-deep sm:mt-10"
    >
      <div className="mx-auto max-w-6xl animate-pulse px-3 py-8 sm:px-4 sm:py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr] lg:gap-10">
          <div>
            <div className="h-6 w-28 rounded-full bg-header-leaf-soft/60" />
            <div className="mt-4 flex flex-col gap-2">
              <div className="h-3 w-full rounded-full bg-header-leaf-soft/40" />
              <div className="h-3 w-4/5 rounded-full bg-header-leaf-soft/40" />
            </div>
          </div>

          <div>
            <div className="h-4 w-24 rounded-full bg-header-leaf-soft/60" />
            <div className="mt-4 flex flex-col gap-2.5">
              {SKELETON_LINKS.map((index) => (
                <div
                  className="h-3 w-20 rounded-full bg-header-leaf-soft/40"
                  key={index}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="h-4 w-24 rounded-full bg-header-leaf-soft/60" />
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {SKELETON_CATEGORIES.map((index) => (
                <div
                  className="h-3 w-20 rounded-full bg-header-leaf-soft/40"
                  key={index}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-header-fg/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-3 w-44 rounded-full bg-header-leaf-soft/40" />
          <div className="h-3 w-36 rounded-full bg-header-leaf-soft/40" />
        </div>
      </div>
    </footer>
  );
}
