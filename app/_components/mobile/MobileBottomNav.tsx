"use client";

import { useIsMobile } from "@/app/_hooks/useIsMobile";
import { CartLink } from "../header/CartLink";
import { SearchBox } from "../header/SearchBox";
import { ThemeToggle } from "../header/ThemeToggle";

export function MobileBottomNav() {
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return (
    <nav
      aria-label="نوار پایین موبایل"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-header-edge bg-linear-to-t from-header-bg-deep to-header-bg pb-[env(safe-area-inset-bottom)] text-header-fg shadow-[0_-8px_24px_var(--color-header-shadow)]"
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-2 px-3">
        <div className="min-w-0 flex-1">
          <SearchBox placement="bottom" />
        </div>
        <CartLink />
        <ThemeToggle iconOnly />
      </div>
    </nav>
  );
}
