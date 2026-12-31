"use client";

import Link from "next/link";
import { products, type Product } from "@/app/_data/products";
import { useCartStore } from "@/app/_store/cartStore";
import { useCartHydrated } from "@/app/_store/useCartHydrated";
import { primaryButtonClass, surfaceClass } from "../ui/styles";
import { AddToCartControl } from "./AddToCartControl";
import { CartSkeleton } from "./CartSkeleton";

const priceFormatter = new Intl.NumberFormat("fa-IR");
const countFormatter = new Intl.NumberFormat("fa-IR");

const productById = new Map(products.map((product) => [product.id, product]));

type CartEntry = {
  product: Product;
  quantity: number;
};

const removeButtonClass =
  "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-emerald-900/45 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:text-emerald-100/45 dark:hover:bg-red-950/40 dark:hover:text-red-300 dark:focus-visible:outline-red-400";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const hydrated = useCartHydrated();

  if (!hydrated) {
    return <CartSkeleton />;
  }

  const entries: CartEntry[] = [];
  for (const [productId, quantity] of Object.entries(items)) {
    const product = productById.get(productId);
    if (product && quantity > 0) {
      entries.push({ product, quantity });
    }
  }

  const totalQuantity = entries.reduce(
    (sum, entry) => sum + entry.quantity,
    0,
  );
  const totalPrice = entries.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-3 py-6 sm:px-4 sm:py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8 sm:gap-4">
        <div className="flex flex-col items-start gap-1.5 sm:gap-2">
          <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
            خریدت را مرور کن
          </span>
          <h1 className="text-[clamp(1.65rem,6.5vw,2.25rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50">
            سبد خرید
          </h1>
          <p className="max-w-xl text-[clamp(0.8rem,3.4vw,1rem)] leading-7 text-emerald-900/70 dark:text-emerald-100/70 sm:leading-8">
            {entries.length > 0
              ? `${countFormatter.format(totalQuantity)} محصول در سبد خریدت منتظرن.`
              : "هنوز محصولی به سبد خریدت اضافه نکردی."}
          </p>
        </div>

        {entries.length > 0 && (
          <button
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-emerald-900/10 bg-white px-3 text-[clamp(0.7rem,2.9vw,0.82rem)] font-semibold text-emerald-800 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-white/10 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:border-red-900/60 dark:hover:bg-red-950/40 dark:hover:text-red-300 dark:focus-visible:outline-emerald-400"
            onClick={clearCart}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M4 7h16" />
              <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              <path d="M6.5 7l.8 12a1 1 0 0 0 1 .9h7.4a1 1 0 0 0 1-.9l.8-12" />
              <path d="M10 11v5M14 11v5" />
            </svg>
            خالی کردن سبد
          </button>
        )}
      </header>

      {entries.length === 0 ? (
        <section
          aria-labelledby="empty-cart-title"
          className={`mx-auto flex max-w-md flex-col items-center rounded-3xl ${surfaceClass} px-5 py-10 text-center sm:px-8 sm:py-12`}
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            <svg
              aria-hidden="true"
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
            >
              <path d="M3.5 4h2l1.8 10.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6.5" />
              <circle cx="9.5" cy="19.2" r="1.4" />
              <circle cx="17" cy="19.2" r="1.4" />
            </svg>
          </span>
          <h2
            className="mt-4 text-[clamp(1.2rem,5vw,1.5rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50"
            id="empty-cart-title"
          >
            سبد خرید تو خالیه
          </h2>
          <p className="mt-2 text-[clamp(0.78rem,3.2vw,0.92rem)] leading-7 text-emerald-900/65 dark:text-emerald-100/65">
            از میان آویز کلید، گوشواره، گردنبند، آویز موبایل و دستبند یکی را
            انتخاب کن و به سبد خریدت اضافه کن.
          </p>
          <Link className={`${primaryButtonClass} mt-5`} href="/products">
            دیدن محصولات
          </Link>
        </section>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start lg:gap-5">
          <section aria-label="محصولات سبد خرید">
            <ul className="flex flex-col gap-3 sm:gap-4">
              {entries.map(({ product, quantity }) => {
                const lineTotal = product.price * quantity;

                return (
                  <li
                    aria-label={product.name}
                    className={`rounded-2xl ${surfaceClass} p-3 sm:rounded-3xl sm:p-4`}
                    key={product.id}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Link
                        aria-label={`مشاهده ${product.name}`}
                        className="flex aspect-square w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-neutral-200 via-neutral-300 to-neutral-400 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:from-neutral-700 dark:via-neutral-800 dark:to-neutral-900 dark:focus-visible:outline-emerald-400 sm:w-24 sm:rounded-2xl md:w-28"
                        href={`/products/${product.id}`}
                      >
                        <span className="flex flex-col items-center gap-1 text-neutral-500 dark:text-neutral-300">
                          <svg
                            aria-hidden="true"
                            className="h-6 w-6 sm:h-8 sm:w-8"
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
                          <span className="text-[clamp(0.58rem,2.4vw,0.72rem)] font-semibold">
                            جای عکس
                          </span>
                        </span>
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-[clamp(0.66rem,2.7vw,0.78rem)] font-semibold text-emerald-700 dark:text-emerald-400">
                              {product.category}
                            </span>
                            <h2 className="mt-1 text-[clamp(0.88rem,3.8vw,1.08rem)] font-bold leading-snug text-emerald-950 dark:text-emerald-50">
                              <Link
                                className="no-underline transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:hover:text-emerald-300 dark:focus-visible:outline-emerald-400"
                                href={`/products/${product.id}`}
                              >
                                {product.name}
                              </Link>
                            </h2>
                            <p className="mt-1 hidden line-clamp-1 text-[clamp(0.72rem,3vw,0.85rem)] leading-6 text-emerald-900/60 dark:text-emerald-100/60 sm:block">
                              {product.description}
                            </p>
                          </div>

                          <button
                            aria-label={`حذف ${product.name} از سبد خرید`}
                            className={removeButtonClass}
                            onClick={() => removeItem(product.id)}
                            type="button"
                          >
                            <svg
                              aria-hidden="true"
                              className="h-[1.05rem] w-[1.05rem]"
                              fill="none"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              viewBox="0 0 24 24"
                            >
                              <path d="M4 7h16" />
                              <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                              <path d="M6.5 7l.8 12a1 1 0 0 0 1 .9h7.4a1 1 0 0 0 1-.9l.8-12" />
                              <path d="M10 11v5M14 11v5" />
                            </svg>
                          </button>
                        </div>

                        <div className="mt-3 flex flex-col gap-2.5 sm:mt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
                          <div className="flex flex-col gap-1">
                            <span className="text-[clamp(0.68rem,2.8vw,0.78rem)] text-emerald-900/60 dark:text-emerald-100/60">
                              قیمت واحد:{" "}
                              {priceFormatter.format(product.price)} تومان
                            </span>
                            <span className="inline-flex items-baseline gap-1">
                              <span className="text-[clamp(0.88rem,3.7vw,1.05rem)] font-black text-emerald-950 dark:text-emerald-50">
                                {priceFormatter.format(lineTotal)}
                              </span>
                              <span className="text-[clamp(0.65rem,2.7vw,0.76rem)] font-semibold text-emerald-900/60 dark:text-emerald-100/60">
                                تومان
                              </span>
                            </span>
                          </div>

                          <AddToCartControl
                            productId={product.id}
                            productName={product.name}
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <aside
            aria-labelledby="cart-summary-title"
            className={`rounded-2xl ${surfaceClass} p-4 sm:rounded-3xl sm:p-5 lg:sticky lg:top-4`}
          >
            <h2
              className="text-[clamp(1.05rem,4.4vw,1.25rem)] font-black text-emerald-950 dark:text-emerald-50"
              id="cart-summary-title"
            >
              خلاصهٔ سفارش
            </h2>

            <dl className="mt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[clamp(0.76rem,3.1vw,0.88rem)] text-emerald-900/65 dark:text-emerald-100/65">
                  تعداد محصولات
                </dt>
                <dd className="text-[clamp(0.8rem,3.3vw,0.92rem)] font-bold text-emerald-950 dark:text-emerald-50">
                  {countFormatter.format(totalQuantity)} عدد
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-[clamp(0.76rem,3.1vw,0.88rem)] text-emerald-900/65 dark:text-emerald-100/65">
                  تعداد اقلام
                </dt>
                <dd className="text-[clamp(0.8rem,3.3vw,0.92rem)] font-bold text-emerald-950 dark:text-emerald-50">
                  {countFormatter.format(entries.length)} نوع
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-3 border-t border-emerald-900/10 pt-3 dark:border-white/10">
                <dt className="text-[clamp(0.88rem,3.6vw,1rem)] font-bold text-emerald-950 dark:text-emerald-50">
                  جمع کل
                </dt>
                <dd className="inline-flex items-baseline gap-1">
                  <span className="text-[clamp(1.05rem,4.8vw,1.35rem)] font-black leading-none text-emerald-950 dark:text-emerald-50">
                    {priceFormatter.format(totalPrice)}
                  </span>
                  <span className="text-[clamp(0.65rem,2.8vw,0.78rem)] font-semibold text-emerald-900/60 dark:text-emerald-100/60">
                    تومان
                  </span>
                </dd>
              </div>
            </dl>

            <p className="mt-3 rounded-xl bg-emerald-50/70 px-3 py-2 text-[clamp(0.68rem,2.8vw,0.8rem)] leading-6 text-emerald-900/65 dark:bg-emerald-900/30 dark:text-emerald-100/65">
              مبلغ نهایی پس از ثبت سفارش و بررسی موجودی محاسبه می‌شود.
            </p>

            <Link className={`${primaryButtonClass} mt-4 w-full`} href="/products">
              ادامه خرید
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
