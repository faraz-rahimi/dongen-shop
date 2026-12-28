import Link from "next/link";
import { categories } from "@/app/data/categories";
import { products, type Product } from "@/app/data/products";
import { surfaceClass } from "../ui/styles";
import { RelatedProductsSlider } from "./RelatedProductsSlider";

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function ProductDetail({ product }: { product: Product }) {
  const category = categories.find((item) => item.name === product.category);
  const relatedProducts = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );

  return (
    <>
      <main className="flex-1 bg-background pb-32 sm:pb-36">
        <div className="mx-auto w-full max-w-6xl px-3 py-6 sm:px-4 sm:py-8">
          <nav
            aria-label="مسیر صفحه"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-[clamp(0.7rem,2.9vw,0.82rem)] font-semibold text-emerald-900/60 dark:text-emerald-100/60"
          >
            <Link
              className="text-emerald-700 no-underline transition-colors hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-300 dark:hover:text-emerald-100 dark:focus-visible:outline-emerald-400"
              href="/products"
            >
              محصولات
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              className="text-emerald-700 no-underline transition-colors hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-300 dark:hover:text-emerald-100 dark:focus-visible:outline-emerald-400"
              href={
                category ? `/products?category=${category.id}` : "/products"
              }
            >
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-emerald-950 dark:text-emerald-50">
              {product.name}
            </span>
          </nav>

          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:gap-4">
            <div className="relative flex aspect-square max-h-[560px] w-full items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-neutral-200 via-neutral-300 to-neutral-400 dark:from-neutral-700 dark:via-neutral-800 dark:to-neutral-900">
              {product.badge && (
                <span className="absolute right-3 top-3 whitespace-nowrap rounded-full bg-emerald-800 px-3 py-1 text-[clamp(0.65rem,2.8vw,0.8rem)] font-bold text-white shadow-md dark:bg-emerald-600 sm:right-5 sm:top-5 sm:px-3.5 sm:py-1.5">
                  {product.badge}
                </span>
              )}

              <div className="flex flex-col items-center gap-2 text-neutral-500 dark:text-neutral-300 sm:gap-3">
                <svg
                  aria-hidden="true"
                  className="h-14 w-14 sm:h-20 sm:w-20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <rect height="16" rx="2" width="18" x="3" y="4" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path
                    d="M21 16l-5-5-4 4-2-2-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[clamp(0.95rem,4vw,1.25rem)] font-semibold">
                  جای عکس
                </span>
              </div>
            </div>

            <section
              aria-labelledby="product-title"
              className={`rounded-3xl ${surfaceClass} p-3 sm:p-4`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[clamp(0.68rem,2.8vw,0.8rem)] font-semibold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-emerald-800 px-3 py-1 text-[clamp(0.68rem,2.8vw,0.8rem)] font-bold text-white dark:bg-emerald-600">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1
                className="mt-3 text-[clamp(1.5rem,6vw,2.25rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50"
                id="product-title"
              >
                {product.name}
              </h1>
              <p className="mt-3 text-[clamp(0.85rem,3.5vw,1.05rem)] leading-8 text-emerald-900/70 dark:text-emerald-100/70">
                {product.description}
              </p>

              <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-emerald-900/10 pt-3 dark:border-white/10 min-[420px]:grid-cols-2 sm:gap-3">
                <div className="rounded-2xl bg-background px-3 py-2.5">
                  <dt className="text-[clamp(0.66rem,2.7vw,0.78rem)] font-semibold text-emerald-900/55 dark:text-emerald-100/55">
                    دسته‌بندی
                  </dt>
                  <dd className="mt-1 text-[clamp(0.82rem,3.3vw,0.95rem)] font-bold text-emerald-950 dark:text-emerald-50">
                    {product.category}
                  </dd>
                </div>
                <div className="rounded-2xl bg-background px-3 py-2.5">
                  <dt className="text-[clamp(0.66rem,2.7vw,0.78rem)] font-semibold text-emerald-900/55 dark:text-emerald-100/55">
                    قیمت
                  </dt>
                  <dd className="mt-1 text-[clamp(0.82rem,3.3vw,0.95rem)] font-bold text-emerald-950 dark:text-emerald-50">
                    {priceFormatter.format(product.price)} تومان
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          {relatedProducts.length > 0 && (
            <RelatedProductsSlider products={relatedProducts} />
          )}
        </div>
      </main>

      <nav
        aria-label="خرید محصول"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-emerald-900/10 bg-white/95 shadow-[0_-6px_28px_rgba(6,78,59,0.16)] backdrop-blur dark:border-white/10 dark:bg-emerald-950/95 dark:shadow-black/50"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 sm:gap-5 sm:px-4 sm:pt-3">
          <span className="flex min-w-0 shrink-0 items-baseline gap-1">
            <span className="text-[clamp(1.05rem,4.8vw,1.4rem)] font-black leading-none text-emerald-950 dark:text-emerald-50">
              {priceFormatter.format(product.price)}
            </span>
            <span className="text-[clamp(0.65rem,2.8vw,0.78rem)] font-semibold text-emerald-900/60 dark:text-emerald-100/60">
              تومان
            </span>
          </span>

          <button
            className="inline-flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-lg bg-emerald-800 px-4 text-[clamp(0.85rem,3.8vw,1rem)] font-bold leading-none text-white shadow-sm shadow-emerald-900/20 transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400 sm:max-w-md"
            type="button"
          >
            افزودن به سبد خرید
          </button>
        </div>
      </nav>
    </>
  );
}
