"use client";

import { useRef } from "react";
import type { Product } from "@/app/_data/products";
import { iconButtonClass } from "../ui/styles";
import { ProductCard } from "./ProductCard";

export function RelatedProductsSlider({
  products,
}: {
  products: readonly Product[];
}) {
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

  return (
    <section
      aria-labelledby="related-products-title"
      className="mt-6 sm:mt-8"
    >
      <div className="mb-3 flex items-end justify-between gap-3 sm:mb-4">
        <div className="min-w-0">
          <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
            از همین دسته‌بندی
          </span>
          <h2
            className="mt-1 text-[clamp(1.2rem,5.2vw,1.7rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50"
            id="related-products-title"
          >
            محصولات مشابه
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            aria-label="محصول قبلی"
            className={iconButtonClass}
            onClick={() => scrollByCard("prev")}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
          <button
            aria-label="محصول بعدی"
            className={iconButtonClass}
            onClick={() => scrollByCard("next")}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
        </div>
      </div>

      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-3 scroll-smooth pb-3 [scrollbar-width:none] sm:gap-5 sm:scroll-px-4 sm:pb-4 [&::-webkit-scrollbar]:hidden"
        ref={trackRef}
      >
        {products.map((product) => (
          <div
            className="w-[72%] shrink-0 snap-start min-[420px]:w-[52%] sm:w-[42%] md:w-[32%] lg:w-[27%] xl:w-[24%]"
            key={product.id}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
