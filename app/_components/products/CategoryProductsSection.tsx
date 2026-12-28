import type { Category } from "@/app/data/categories";
import type { Product } from "@/app/data/products";
import { ProductCard } from "./ProductCard";

const countFormatter = new Intl.NumberFormat("fa-IR");

type CategoryProductsSectionProps = {
  category: Category;
  products: Product[];
};

export function CategoryProductsSection({
  category,
  products,
}: CategoryProductsSectionProps) {
  const headingId = `category-${category.id}`;

  return (
    <section aria-labelledby={headingId}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2 sm:mb-6 sm:gap-3">
        <div>
          <h2
            className="text-[clamp(1.2rem,5.2vw,1.7rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50"
            id={headingId}
          >
            {category.name}
          </h2>
          <p className="mt-1 text-[clamp(0.72rem,3vw,0.875rem)] text-emerald-900/60 dark:text-emerald-100/60">
            {category.description}
          </p>
        </div>

        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[clamp(0.68rem,2.8vw,0.8rem)] font-semibold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
          {countFormatter.format(products.length)} محصول
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
