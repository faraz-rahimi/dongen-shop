import type { Product } from "@/app/data/products";

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-sm shadow-emerald-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10 dark:border-white/10 dark:bg-emerald-950/60 dark:shadow-black/20 dark:hover:shadow-black/40 sm:rounded-3xl">
      <div className="relative m-1.5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-neutral-200 via-neutral-300 to-neutral-400 min-[420px]:aspect-square dark:from-neutral-700 dark:via-neutral-800 dark:to-neutral-900 sm:m-2 sm:rounded-2xl">
        {product.badge && (
          <span className="absolute right-2 top-2 whitespace-nowrap rounded-full bg-emerald-800 px-2 py-0.5 text-[clamp(0.6rem,2.6vw,0.75rem)] font-bold text-white shadow-md dark:bg-emerald-600 sm:right-3 sm:top-3 sm:px-3 sm:py-1">
            {product.badge}
          </span>
        )}
        <div className="flex flex-col items-center gap-1.5 text-neutral-500 dark:text-neutral-300 sm:gap-2">
          <svg
            aria-hidden="true"
            className="h-8 w-8 sm:h-10 sm:w-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <rect height="16" rx="2" width="18" x="3" y="4" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="M21 16l-5-5-4 4-2-2-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[clamp(0.7rem,3vw,0.875rem)] font-semibold">
            جای عکس
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 pt-1.5 sm:gap-2 sm:p-4 sm:pt-2">
        <span className="text-[clamp(0.65rem,2.8vw,0.75rem)] font-semibold text-emerald-700 dark:text-emerald-400">
          {product.category}
        </span>
        <h3 className="text-[clamp(0.9rem,4vw,1.125rem)] font-bold leading-snug text-emerald-950 dark:text-emerald-50">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-[clamp(0.72rem,3vw,0.875rem)] leading-5 text-emerald-900/65 dark:text-emerald-100/65 sm:leading-6">
          {product.description}
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-3">
          <div className="flex items-baseline gap-1">
            <span className="text-[clamp(0.95rem,4vw,1.125rem)] font-black text-emerald-900 dark:text-emerald-100">
              {priceFormatter.format(product.price)}
            </span>
            <span className="text-[clamp(0.65rem,2.6vw,0.75rem)] text-emerald-900/60 dark:text-emerald-100/60">
              تومان
            </span>
          </div>
          <button
            className="w-full cursor-pointer rounded-full bg-emerald-800 px-3 py-2 text-[clamp(0.72rem,3vw,0.875rem)] font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400 sm:w-auto sm:px-4"
            type="button"
          >
            افزودن به سبد
          </button>
        </div>
      </div>
    </article>
  );
}
