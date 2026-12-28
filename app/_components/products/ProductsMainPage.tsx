"use client";

import { useRef } from "react";
import { products } from "@/app/data/products";
import { ProductCard } from "./ProductCard";

// TODO: move the full product list to the dedicated products page later.
const HOME_PRODUCT_LIMIT = 12;

export function ProductsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16;
    const step = (firstCard?.offsetWidth ?? 260) + gap;
    // In RTL the next items are to the left, which is negative scrollLeft.
    track.scrollBy({
      left: direction === "next" ? -step : step,
      behavior: "smooth",
    });
  }

  const bestsellers = products.slice(0, HOME_PRODUCT_LIMIT);

  return (
    <section className="bg-background pb-14 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-end justify-between gap-3 px-4 sm:mb-7 sm:px-5">
          <div>
            <h2 className="text-[clamp(1.35rem,5.8vw,1.875rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50">
              پرفروش‌های هفته
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              aria-label="محصول قبلی"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-900/15 bg-white text-lg text-emerald-800 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-white/15 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900/60 dark:focus-visible:outline-emerald-400 sm:h-10 sm:w-10"
              onClick={() => scrollByCard("prev")}
              type="button"
            >
              <span aria-hidden="true">→</span>
            </button>
            <button
              aria-label="محصول بعدی"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-emerald-900/15 bg-white text-lg text-emerald-800 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-white/15 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900/60 dark:focus-visible:outline-emerald-400 sm:h-10 sm:w-10"
              onClick={() => scrollByCard("next")}
              type="button"
            >
              <span aria-hidden="true">←</span>
            </button>
          </div>
        </div>

        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:gap-6 sm:scroll-px-5 sm:px-5 [&::-webkit-scrollbar]:hidden"
          ref={trackRef}
        >
          {bestsellers.map((product) => (
            <div
              className="w-[65%] shrink-0 snap-start min-[420px]:w-[46%] sm:w-[42%] md:w-[31%] lg:w-[26%]"
              key={product.id}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
