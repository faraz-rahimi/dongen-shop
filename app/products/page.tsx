"use client";

import { useState } from "react";
import { categories, type CategoryId } from "@/app/data/categories";
import { products } from "@/app/data/products";
import { Header } from "../_components/header/Header";
import { ProductCard } from "../_components/products/ProductCard";
import { primaryButtonClass, surfaceClass } from "../_components/ui/styles";

const countFormatter = new Intl.NumberFormat("fa-IR");

const categoryGroups = categories.map((category) => ({
  category,
  products: products.filter((product) => product.category === category.name),
}));

export default function ProductsPage() {
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    () => categories.map((category) => category.id),
  );

  function toggleCategory(categoryId: CategoryId) {
    setSelectedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId],
    );
  }

  function selectAllCategories() {
    setSelectedCategories(categories.map((category) => category.id));
  }

  const allSelected = selectedCategories.length === categories.length;

  function toggleAllCategories() {
    setSelectedCategories(allSelected ? [] : categories.map((category) => category.id));
  }
  const visibleGroups = categoryGroups.filter(({ category }) =>
    selectedCategories.includes(category.id),
  );

  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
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
              aria-label="فیلتر دسته‌بندی محصولات"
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
            </aside>

            <div className="flex flex-col gap-8 sm:gap-10">
              {visibleGroups.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 px-4 py-10 text-center dark:border-emerald-800 dark:bg-emerald-950/40">
                  <p className="text-[clamp(0.95rem,4vw,1.1rem)] font-bold text-emerald-950 dark:text-emerald-50">
                    هیچ دسته‌بندی‌ای انتخاب نشده
                  </p>
                  <p className="mt-2 text-[clamp(0.75rem,3vw,0.9rem)] leading-6 text-emerald-900/65 dark:text-emerald-100/65">
                    برای دیدن محصولات حداقل یک دسته‌بندی را انتخاب کن.
                  </p>
                  <button
                    className={`${primaryButtonClass} mt-4`}
                    onClick={selectAllCategories}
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
                      <section aria-labelledby={headingId} key={category.id}>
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
      </main>
    </>
  );
}
