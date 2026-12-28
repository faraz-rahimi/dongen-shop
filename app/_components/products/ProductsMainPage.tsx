"use client";

import { useRef } from "react";
import { products } from "@/app/data/products";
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
    <section className="bg-background pb-14 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-end justify-between gap-3 px-4 sm:mb-7 sm:px-5">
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
