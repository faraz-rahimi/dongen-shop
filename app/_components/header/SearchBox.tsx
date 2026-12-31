"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { products, searchProducts } from "@/app/_data/products";

const countFormatter = new Intl.NumberFormat("fa-IR");
const priceFormatter = new Intl.NumberFormat("fa-IR");

type SearchBoxProps = {
  placement?: "header" | "bottom";
};

const dropdownPositionClass = {
  header: "absolute inset-x-0 top-full z-50 mt-2",
  bottom:
    "fixed inset-x-3 bottom-[calc(var(--mobile-bottom-nav-height)+env(safe-area-inset-bottom)+0.5rem)] z-50",
};

export function SearchBox({ placement = "header" }: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = query.trim();
  const results = useMemo(
    () => searchProducts(products, trimmedQuery),
    [trimmedQuery],
  );
  const showDropdown = open && trimmedQuery.length > 0;

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstResult = results[0];
    if (!firstResult) return;

    setOpen(false);
    router.push(`/products/${firstResult.id}`);
  }

  function clearSearch() {
    setQuery("");
    setOpen(false);
    inputRef.current?.focus();
  }

  return (
    <div className="relative w-full" ref={containerRef}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-header-control-fg/65 sm:h-[1.1rem] sm:w-[1.1rem]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>

          <input
            aria-autocomplete="list"
            aria-controls="search-results"
            aria-expanded={showDropdown}
            aria-label="جستجوی محصولات"
            className="h-11 w-full rounded-full border border-header-control-border bg-header-control-bg pr-10 pl-10 text-[clamp(0.78rem,3.2vw,0.9rem)] font-medium text-header-control-fg placeholder:text-header-control-fg/50 outline-none transition-colors focus:border-header-leaf-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-control-border [&::-webkit-search-cancel-button]:hidden"
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            onFocus={() => {
              if (trimmedQuery.length > 0) setOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setOpen(false);
                event.currentTarget.blur();
              }
            }}
            placeholder="جستجوی محصول یا دسته‌بندی..."
            ref={inputRef}
            role="combobox"
            type="search"
            value={query}
          />

          {query.length > 0 && (
            <button
              aria-label="پاک کردن جستجو"
              className="absolute left-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-header-control-fg/65 transition-colors hover:bg-header-leaf-soft/40 hover:text-header-control-fg focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-header-control-border"
              onClick={clearSearch}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
      </form>

      {showDropdown && (
        <div
          className={`${dropdownPositionClass[placement]} overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-xl shadow-emerald-950/20 dark:border-white/10 dark:bg-emerald-950 dark:shadow-black/50`}
        >
          {results.length > 0 ? (
            <>
              <div className="flex items-center justify-between gap-2 border-b border-emerald-900/10 px-3 py-2 dark:border-white/10">
                <span className="text-[clamp(0.7rem,2.9vw,0.8rem)] font-bold text-emerald-800 dark:text-emerald-300">
                  نتیجه‌های جستجو
                </span>
                <span className="shrink-0 text-[clamp(0.66rem,2.7vw,0.76rem)] font-semibold text-emerald-900/55 dark:text-emerald-100/55">
                  {countFormatter.format(results.length)} محصول
                </span>
              </div>

              <ul
                aria-label="نتیجه‌های جستجو"
                className="max-h-80 overflow-y-auto p-1.5"
                id="search-results"
              >
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 no-underline transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700 dark:hover:bg-emerald-900/50 dark:focus-visible:outline-emerald-400"
                      href={`/products/${product.id}`}
                      onClick={() => setOpen(false)}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-neutral-200 to-neutral-300 text-neutral-500 dark:from-neutral-700 dark:to-neutral-800 dark:text-neutral-300">
                        <svg
                          aria-hidden="true"
                          className="h-5 w-5"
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
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[clamp(0.78rem,3.2vw,0.9rem)] font-bold text-emerald-950 dark:text-emerald-50">
                          {product.name}
                        </span>
                        <span className="mt-0.5 block truncate text-[clamp(0.66rem,2.7vw,0.76rem)] text-emerald-900/60 dark:text-emerald-100/60">
                          {product.category}
                        </span>
                      </span>
                      <span className="shrink-0 text-[clamp(0.68rem,2.8vw,0.78rem)] font-bold text-emerald-800 dark:text-emerald-300">
                        {priceFormatter.format(product.price)} تومان
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-[clamp(0.82rem,3.3vw,0.95rem)] font-bold text-emerald-950 dark:text-emerald-50">
                محصولی پیدا نشد
              </p>
              <p className="mt-1.5 text-[clamp(0.7rem,2.9vw,0.82rem)] leading-6 text-emerald-900/60 dark:text-emerald-100/60">
                نام محصول یا دسته‌بندی دیگری را امتحان کن.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
