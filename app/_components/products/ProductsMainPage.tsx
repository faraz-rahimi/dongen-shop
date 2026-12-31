"use client";

import { useRef } from "react";
import { products } from "@/app/_data/products";
import { iconButtonClass } from "../ui/styles";
import { ProductCard } from "./ProductCard";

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

  const bestsellers = products.filter((product) => product.badge);

  return (
    <section
      aria-labelledby="bestsellers-title"
      className="scroll-mt-4 bg-background py-6 sm:py-8"
      id="bestsellers"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-end justify-between gap-3 px-3 sm:mb-7 sm:px-4">
          <div className="min-w-0">
            <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
              انتخاب مشتری‌ها
            </span>
            <h2
              className="mt-1.5 text-[clamp(1.35rem,5.8vw,1.875rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50 sm:mt-2"
              id="bestsellers-title"
            >
              پرفروش‌های هفته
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
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-3 scroll-smooth px-3 pb-4 [scrollbar-width:none] sm:gap-6 sm:scroll-px-4 sm:px-4 [&::-webkit-scrollbar]:hidden"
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
