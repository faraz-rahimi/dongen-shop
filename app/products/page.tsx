"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, type CategoryId } from "@/app/_data/categories";
import { filterProducts, products } from "@/app/_data/products";
import { Header } from "../_components/header/Header";
import { ProductCard } from "../_components/products/ProductCard";
import { ProductsPageSkeleton } from "../_components/products/ProductsPageSkeleton";
import {
  primaryButtonClass,
  rangeInputClass,
  surfaceClass,
} from "../_components/ui/styles";

const countFormatter = new Intl.NumberFormat("fa-IR");

const productPrices = products.map((product) => product.price);
const PRICE_MIN = productPrices.length > 0 ? Math.min(...productPrices) : 0;
const PRICE_MAX = productPrices.length > 0 ? Math.max(...productPrices) : 0;
const PRICE_STEP = 5000;

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizePriceInput(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String(PERSIAN_DIGITS.indexOf(digit)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(ARABIC_DIGITS.indexOf(digit)),
    )
    .replace(/[^\d]/g, "");
}

const priceInputClass =
  "h-10 w-full rounded-xl border border-emerald-900/10 bg-background px-2.5 text-[clamp(0.78rem,3.2vw,0.9rem)] font-bold text-emerald-950 outline-none transition-colors focus:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700 dark:border-white/10 dark:bg-emerald-950/40 dark:text-emerald-50 dark:focus-visible:outline-emerald-400";

const categoryGroups = categories.map((category) => ({
  category,
  products: products.filter((product) => product.category === category.name),
}));

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <Suspense fallback={<ProductsPageSkeleton />}>
          <ProductsPageContentWithQuery />
        </Suspense>
      </main>
    </>
  );
}

function ProductsPageContentWithQuery() {
  const searchParams = useSearchParams();
  const requestedCategoryId = searchParams.get("category");

  return (
    <ProductsPageContent
      key={requestedCategoryId ?? "all"}
      requestedCategoryId={requestedCategoryId}
    />
  );
}

function ProductsPageContent({
  requestedCategoryId,
}: {
  requestedCategoryId: string | null;
}) {
  const router = useRouter();
  const requestedCategory = categories.find(
    (category) => category.id === requestedCategoryId,
  );

  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    () =>
      requestedCategory
        ? [requestedCategory.id]
        : categories.map((category) => category.id),
  );
  const sectionRefs = useRef<Partial<Record<CategoryId, HTMLElement | null>>>(
    {},
  );
  const hasScrolledRef = useRef(false);

  // Category cards on the home page link here with ?category=<id>.
  // Scroll to that category's section using its ref.
  useEffect(() => {
    if (!requestedCategory || hasScrolledRef.current) return;

    const section = sectionRefs.current[requestedCategory.id];
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
    hasScrolledRef.current = true;
  }, [requestedCategory]);

  function toggleCategory(categoryId: CategoryId) {
    setSelectedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId],
    );
  }

  const [minPrice, setMinPrice] = useState(PRICE_MIN);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [minPriceInput, setMinPriceInput] = useState(String(PRICE_MIN));
  const [maxPriceInput, setMaxPriceInput] = useState(String(PRICE_MAX));

  const allSelected = selectedCategories.length === categories.length;

  function toggleAllCategories() {
    setSelectedCategories(
      allSelected ? [] : categories.map((category) => category.id),
    );
  }

  function applyPriceRange(nextMin: number, nextMax: number) {
    setMinPrice(nextMin);
    setMaxPrice(nextMax);
    setMinPriceInput(String(nextMin));
    setMaxPriceInput(String(nextMax));
  }

  function updateMinPrice(value: number) {
    applyPriceRange(Math.min(value, maxPrice), maxPrice);
  }

  function updateMaxPrice(value: number) {
    applyPriceRange(minPrice, Math.max(value, minPrice));
  }

  function commitMinPriceInput() {
    const parsed = Number(minPriceInput);
    const nextMin =
      minPriceInput.trim() !== "" && Number.isFinite(parsed)
        ? Math.min(Math.max(parsed, PRICE_MIN), maxPrice)
        : minPrice;
    applyPriceRange(nextMin, maxPrice);
  }

  function commitMaxPriceInput() {
    const parsed = Number(maxPriceInput);
    const nextMax =
      maxPriceInput.trim() !== "" && Number.isFinite(parsed)
        ? Math.max(Math.min(parsed, PRICE_MAX), minPrice)
        : maxPrice;
    applyPriceRange(minPrice, nextMax);
  }

  function resetFilters() {
    setSelectedCategories(categories.map((category) => category.id));
    applyPriceRange(PRICE_MIN, PRICE_MAX);

    if (requestedCategoryId !== null) {
      router.replace("/products");
    }
  }

  const selectedCategoryNames = categories
    .filter((category) => selectedCategories.includes(category.id))
    .map((category) => category.name);

  const filteredProducts = filterProducts(products, {
    categories: selectedCategoryNames,
    minPrice,
    maxPrice,
  });

  const visibleGroups = categoryGroups
    .map(({ category }) => ({
      category,
      products: filteredProducts.filter(
        (product) => product.category === category.name,
      ),
    }))
    .filter(({ products: groupProducts }) => groupProducts.length > 0);

  const priceSpan = PRICE_MAX - PRICE_MIN;
  const minPercent =
    priceSpan > 0 ? ((minPrice - PRICE_MIN) / priceSpan) * 100 : 0;
  const maxPercent =
    priceSpan > 0 ? ((maxPrice - PRICE_MIN) / priceSpan) * 100 : 100;
  const isPriceFiltered = minPrice > PRICE_MIN || maxPrice < PRICE_MAX;

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 py-6 sm:px-4 sm:py-8">
          <header className="mb-6 flex flex-col items-start gap-1.5 sm:mb-8 sm:gap-2">
            <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
              همهٔ اکسسوری‌ها
            </span>
            <h1 className="text-[clamp(1.65rem,6.5vw,2.25rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50">
              محصولات دانجن شاپ
            </h1>
            <p className="max-w-xl text-[clamp(0.8rem,3.4vw,1rem)] leading-7 text-emerald-900/70 dark:text-emerald-100/70 sm:leading-8">
              از آویز کلید و گوشواره تا گردنبند و دستبند، همهٔ اکسسوری‌های کیوت
              دانجن شاپ را به تفکیک دسته‌بندی ببین و انتخاب کن.
            </p>
          </header>

          <div className="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-5">
            <aside
              aria-label="فیلتر محصولات"
              className={`rounded-2xl ${surfaceClass} p-3 sm:p-4 lg:sticky lg:top-4`}
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-1 py-1.5 text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-50 dark:focus-visible:outline-emerald-400 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="text-[clamp(1rem,4.2vw,1.15rem)] font-black">
                      دسته‌بندی‌ها
                    </span>
                    <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[clamp(0.62rem,2.6vw,0.72rem)] font-semibold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {allSelected
                        ? "همه"
                        : countFormatter.format(selectedCategories.length)}
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-emerald-700 transition-transform group-open:rotate-180 dark:text-emerald-300"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>

                <div className="mt-3 border-t border-emerald-900/10 pt-3 dark:border-white/10">
                  <p className="mb-2 text-[clamp(0.7rem,2.9vw,0.8rem)] leading-5 text-emerald-900/60 dark:text-emerald-100/60">
                    چند دسته‌بندی را می‌توانی با هم انتخاب کنی.
                  </p>

                  <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2 lg:grid-cols-1">
                    <label
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-2.5 py-2 transition-colors ${
                        allSelected
                          ? "border-emerald-400 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-900/40"
                          : "border-emerald-900/10 bg-background hover:border-emerald-300 dark:border-white/10 dark:bg-emerald-950/40 dark:hover:border-emerald-800"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <input
                          checked={allSelected}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-emerald-700 dark:accent-emerald-400"
                          onChange={toggleAllCategories}
                          type="checkbox"
                        />
                        <span className="truncate text-[clamp(0.8rem,3.2vw,0.92rem)] font-bold text-emerald-950 dark:text-emerald-50">
                          همه
                        </span>
                      </span>
                      <span className="shrink-0 text-[clamp(0.66rem,2.7vw,0.76rem)] font-semibold text-emerald-700/75 dark:text-emerald-300/75">
                        {countFormatter.format(products.length)}
                      </span>
                    </label>

                    {categoryGroups.map(
                      ({ category, products: categoryProducts }) => {
                        const checked = selectedCategories.includes(
                          category.id,
                        );

                        return (
                          <label
                            className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-2.5 py-2 transition-colors ${
                              checked
                                ? "border-emerald-400 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-900/40"
                                : "border-emerald-900/10 bg-background hover:border-emerald-300 dark:border-white/10 dark:bg-emerald-950/40 dark:hover:border-emerald-800"
                            }`}
                            key={category.id}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <input
                                checked={checked}
                                className="h-4 w-4 shrink-0 cursor-pointer accent-emerald-700 dark:accent-emerald-400"
                                onChange={() => toggleCategory(category.id)}
                                type="checkbox"
                              />
                              <span className="truncate text-[clamp(0.8rem,3.2vw,0.92rem)] font-bold text-emerald-950 dark:text-emerald-50">
                                {category.name}
                              </span>
                            </span>
                            <span className="shrink-0 text-[clamp(0.66rem,2.7vw,0.76rem)] font-semibold text-emerald-700/75 dark:text-emerald-300/75">
                              {countFormatter.format(categoryProducts.length)}
                            </span>
                          </label>
                        );
                      },
                    )}
                  </div>
                </div>
              </details>

              <details className="group mt-3 border-t border-emerald-900/10 pt-3 dark:border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-1 py-1.5 text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-50 dark:focus-visible:outline-emerald-400 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="text-[clamp(1rem,4.2vw,1.15rem)] font-black">
                      محدوده قیمت
                    </span>
                    {isPriceFiltered && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      />
                    )}
                  </span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-emerald-700 transition-transform group-open:rotate-180 dark:text-emerald-300"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>

                <div className="mt-3">
                  <div className="flex items-end gap-2">
                    <label className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="text-[clamp(0.68rem,2.8vw,0.78rem)] font-semibold text-emerald-900/65 dark:text-emerald-100/65">
                        از (تومان)
                      </span>
                      <input
                        className={priceInputClass}
                        inputMode="numeric"
                        onBlur={commitMinPriceInput}
                        onChange={(event) =>
                          setMinPriceInput(
                            normalizePriceInput(event.target.value),
                          )
                        }
                        onKeyDown={(event) => {
                          if (event.key === "Enter") event.currentTarget.blur();
                        }}
                        value={minPriceInput}
                      />
                    </label>
                    <span className="pb-2.5 text-emerald-900/40 dark:text-emerald-100/40">
                      —
                    </span>
                    <label className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="text-[clamp(0.68rem,2.8vw,0.78rem)] font-semibold text-emerald-900/65 dark:text-emerald-100/65">
                        تا (تومان)
                      </span>
                      <input
                        className={priceInputClass}
                        inputMode="numeric"
                        onBlur={commitMaxPriceInput}
                        onChange={(event) =>
                          setMaxPriceInput(
                            normalizePriceInput(event.target.value),
                          )
                        }
                        onKeyDown={(event) => {
                          if (event.key === "Enter") event.currentTarget.blur();
                        }}
                        value={maxPriceInput}
                      />
                    </label>
                  </div>

                  <div className="relative mt-4 h-5" dir="ltr">
                    <div className="absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-emerald-100 dark:bg-emerald-900/60" />
                    <div
                      className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      style={{
                        left: `${minPercent}%`,
                        right: `${100 - maxPercent}%`,
                      }}
                    />
                    <input
                      aria-label="کمترین قیمت"
                      className={rangeInputClass}
                      max={PRICE_MAX}
                      min={PRICE_MIN}
                      onChange={(event) =>
                        updateMinPrice(Number(event.target.value))
                      }
                      step={PRICE_STEP}
                      type="range"
                      value={minPrice}
                    />
                    <input
                      aria-label="بیشترین قیمت"
                      className={rangeInputClass}
                      max={PRICE_MAX}
                      min={PRICE_MIN}
                      onChange={(event) =>
                        updateMaxPrice(Number(event.target.value))
                      }
                      step={PRICE_STEP}
                      type="range"
                      value={maxPrice}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[clamp(0.66rem,2.7vw,0.76rem)] font-semibold text-emerald-700/75 dark:text-emerald-300/75">
                    <span>{countFormatter.format(minPrice)} تومان</span>
                    <span>{countFormatter.format(maxPrice)} تومان</span>
                  </div>
                </div>
              </details>
            </aside>

            <div className="flex flex-col gap-8 sm:gap-10">
              {visibleGroups.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 px-4 py-10 text-center dark:border-emerald-800 dark:bg-emerald-950/40">
                  <p className="text-[clamp(0.95rem,4vw,1.1rem)] font-bold text-emerald-950 dark:text-emerald-50">
                    {selectedCategories.length === 0
                      ? "هیچ دسته‌بندی‌ای انتخاب نشده"
                      : "محصولی با این فیلترها پیدا نشد"}
                  </p>
                  <p className="mt-2 text-[clamp(0.75rem,3vw,0.9rem)] leading-6 text-emerald-900/65 dark:text-emerald-100/65">
                    {selectedCategories.length === 0
                      ? "برای دیدن محصولات حداقل یک دسته‌بندی را انتخاب کن."
                      : "دسته‌بندی یا محدودهٔ قیمت را تغییر بده تا محصولات نمایش داده شوند."}
                  </p>
                  <button
                    className={`${primaryButtonClass} mt-4`}
                    onClick={resetFilters}
                    type="button"
                  >
                    نمایش همهٔ محصولات
                  </button>
                </div>
              ) : (
                visibleGroups.map(
                  ({ category, products: categoryProducts }) => {
                    const headingId = `category-${category.id}`;

                    return (
                      <section
                        aria-labelledby={headingId}
                        className="scroll-mt-4"
                        key={category.id}
                        ref={(element) => {
                          sectionRefs.current[category.id] = element;
                        }}
                      >
                        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5 sm:gap-3">
                          <div>
                            <h2
                              className="text-[clamp(1.2rem,5.2vw,1.7rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50"
                              id={headingId}
                            >
                              {category.name}
                            </h2>
                            <p className="mt-1 line-clamp-1 text-[clamp(0.72rem,3vw,0.875rem)] text-emerald-900/60 dark:text-emerald-100/60">
                              {category.description}
                            </p>
                          </div>

                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[clamp(0.68rem,2.8vw,0.8rem)] font-semibold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {countFormatter.format(categoryProducts.length)}{" "}
                            محصول
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                          {categoryProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                          ))}
                        </div>
                      </section>
                    );
                  },
                )
              )}
            </div>
          </div>
        </div>
  );
}
