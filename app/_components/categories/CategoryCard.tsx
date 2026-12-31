import type { Category, CategoryId } from "@/app/_data/categories";
import Link from "next/link";
import { surfaceClass } from "../ui/styles";

function CategoryIcon({ id }: { id: CategoryId }) {
  const commonProps = {
    "aria-hidden": true,
    className: "h-6 w-6 sm:h-7 sm:w-7",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
    viewBox: "0 0 24 24",
  };

  switch (id) {
    case "keychain":
      return (
        <svg {...commonProps}>
          <circle cx="8" cy="15" r="4" />
          <path d="M11 12l8-8" />
          <path d="M16 7l3 3" />
          <path d="M14 9l2 2" />
        </svg>
      );
    case "earrings":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="4.5" r="1.8" />
          <path d="M12 6.5v4" />
          <path d="M12 10.5l-4 5.2a4 4 0 0 0 8 0l-4-5.2Z" />
        </svg>
      );
    case "necklace":
      return (
        <svg {...commonProps}>
          <path d="M5 4.5c0 6 3 9.5 7 9.5s7-3.5 7-9.5" />
          <circle cx="12" cy="17.5" r="2.5" />
        </svg>
      );
    case "phone-charm":
      return (
        <svg {...commonProps}>
          <rect height="17" rx="2" width="9" x="5.5" y="3.5" />
          <path d="M10 17.5h.01" />
          <path d="M17.5 16.5l2.2 2.2-2.2 2.2-2.2-2.2 2.2-2.2Z" />
        </svg>
      );
    case "bracelet":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="5" r="1.4" />
          <circle cx="19" cy="12" r="1.4" />
          <circle cx="12" cy="19" r="1.4" />
          <circle cx="5" cy="12" r="1.4" />
        </svg>
      );
  }
}

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/products?category=${category.id}`}
      className={`group flex w-full shrink-0 snap-start flex-col items-center gap-2 rounded-2xl ${surfaceClass} px-3 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:hover:border-emerald-700 dark:hover:shadow-black/40 dark:focus-visible:outline-emerald-400 sm:gap-2.5 sm:rounded-3xl sm:px-4 sm:py-5`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-50 to-lime-100 text-emerald-700 transition-transform duration-300 group-hover:scale-110 dark:from-emerald-900 dark:to-lime-950 dark:text-emerald-300 sm:h-12 sm:w-12">
        <CategoryIcon id={category.id} />
      </span>
      <span className="text-[clamp(0.85rem,3.5vw,1rem)] font-bold text-emerald-950 dark:text-emerald-50">
        {category.name}
      </span>
      <span className="block w-full truncate text-[clamp(0.68rem,2.8vw,0.78rem)] leading-5 text-emerald-900/60 dark:text-emerald-100/60">
        {category.description}
      </span>
    </Link>
  );
}
