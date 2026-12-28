"use client";

import Link from "next/link";
import {
  selectTotalQuantity,
  useCartStore,
} from "@/app/store/cartStore";

const countFormatter = new Intl.NumberFormat("fa-IR");

export function CartLink() {
  const totalQuantity = useCartStore(selectTotalQuantity);
  const label =
    totalQuantity > 0
      ? `سبد خرید، ${countFormatter.format(totalQuantity)} محصول`
      : "سبد خرید";

  return (
    <Link
      aria-label={label}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-header-control-border bg-header-control-bg text-header-control-fg no-underline transition-colors hover:border-header-leaf-soft hover:bg-header-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-control-border"
      href="/cart"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M3.5 4h2l1.8 10.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6.5" />
        <circle cx="9.5" cy="19.2" r="1.4" />
        <circle cx="17" cy="19.2" r="1.4" />
      </svg>

      {totalQuantity > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[clamp(0.58rem,2.4vw,0.7rem)] font-black leading-none text-emerald-950 shadow-md shadow-black/25 ring-2 ring-header-bg"
        >
          {countFormatter.format(totalQuantity)}
        </span>
      )}
    </Link>
  );
}
