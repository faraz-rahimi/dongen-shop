"use client";

import Link from "next/link";
import { useIsMobile } from "@/app/_hooks/useIsMobile";
import { CartLink } from "./CartLink";
import { SearchBox } from "./SearchBox";
import { ThemeToggle } from "./ThemeToggle";

function HeaderFoliage() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden"
      viewBox="0 0 1200 96"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g
        className="stroke-header-branch"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M-20 78 C 40 70, 70 28, 130 36 C 190 44, 210 12, 270 22 C 330 32, 350 70, 420 62" />
        <path d="M90 34 C 120 18, 146 22, 158 40" />
        <path d="M210 20 C 236 6, 262 14, 270 34" />
        <path d="M1220 70 C 1140 78, 1100 30, 1030 38 C 960 46, 930 14, 860 24 C 790 34, 760 72, 690 60" />
        <path d="M1040 36 C 1008 16, 982 24, 968 44" />
        <path d="M900 24 C 874 8, 846 16, 838 36" />
        <path d="M480 88 C 520 64, 560 84, 600 52 C 640 20, 690 40, 730 18" />
      </g>
      <g className="fill-header-leaf">
        <path d="M128 36 C 140 18, 162 22, 158 40 C 146 50, 124 46, 128 36 Z" />
        <path d="M214 22 C 228 4, 252 10, 246 30 C 232 40, 208 34, 214 22 Z" />
        <path d="M1042 38 C 1028 20, 1004 26, 1010 44 C 1024 54, 1048 48, 1042 38 Z" />
        <path d="M892 24 C 876 6, 852 12, 858 32 C 872 42, 898 36, 892 24 Z" />
        <path d="M560 70 C 548 52, 528 58, 534 76 C 548 86, 568 78, 560 70 Z" />
      </g>
      <g className="fill-header-leaf-soft">
        <path d="M168 30 C 176 16, 194 18, 190 32 C 182 40, 164 38, 168 30 Z" />
        <path d="M248 28 C 258 14, 276 18, 270 34 C 260 42, 244 38, 248 28 Z" />
        <path d="M990 34 C 980 18, 962 22, 968 38 C 978 46, 996 42, 990 34 Z" />
        <path d="M848 30 C 836 16, 818 20, 824 36 C 834 44, 852 40, 848 30 Z" />
        <path d="M640 40 C 652 24, 672 28, 666 46 C 654 54, 634 48, 640 40 Z" />
        <path d="M700 28 C 710 14, 728 18, 722 34 C 712 42, 696 36, 700 28 Z" />
      </g>
    </svg>
  );
}

export function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="relative isolate z-30 border-b border-header-edge bg-linear-to-b from-header-bg to-header-bg-deep text-header-fg shadow-header">
      <HeaderFoliage />
      <div className="relative z-10 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <Link
          className="col-start-1 row-start-1 text-[clamp(1.05rem,4.8vw,1.35rem)] font-bold tracking-[0.01em] text-header-fg no-underline [text-shadow:0_1px_2px_var(--color-header-shadow)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-header-control-border"
          href="/"
        >
          دانجن شاپ
        </Link>

        {!isMobile && (
          <div className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-2 md:row-start-1 md:mx-auto md:w-full md:max-w-xl">
            <SearchBox />
          </div>
        )}

        <div className="col-start-2 row-start-1 flex items-center justify-end gap-2 md:col-start-3 md:row-start-1 md:gap-3">
          <Link
            className="text-[clamp(0.78rem,3.4vw,1rem)] font-semibold text-header-fg no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-header-control-border"
            href="/login"
          >
            ورود
          </Link>
          {!isMobile && (
            <>
              <ThemeToggle />
              <CartLink />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
