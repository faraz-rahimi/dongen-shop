import { categories } from "@/app/data/categories";
import { products } from "@/app/data/products";
import { CategoryProductsSection } from "./CategoryProductsSection";

export function ProductsPageContent() {
  const categoryGroups = categories.map((category) => ({
    category,
    products: products.filter((product) => product.category === category.name),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
      <header className="mb-8 flex flex-col items-start gap-2 sm:mb-12 sm:gap-3">
        <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
          همهٔ اکسسوری‌ها
        </span>
        <h1 className="text-[clamp(1.65rem,6.5vw,2.25rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50">
          محصولات دنجن شاپ
        </h1>
        <p className="max-w-xl text-[clamp(0.8rem,3.4vw,1rem)] leading-7 text-emerald-900/70 dark:text-emerald-100/70 sm:leading-8">
          از آویز کلید و گوشواره تا گردنبند و دستبند، همهٔ اکسسوری‌های کیوت
          دنجن شاپ را به تفکیک دسته‌بندی ببین و انتخاب کن.
        </p>
      </header>

      <div className="flex flex-col gap-10 sm:gap-14">
        {categoryGroups.map(({ category, products: categoryProducts }) => (
          <CategoryProductsSection
            category={category}
            key={category.id}
            products={categoryProducts}
          />
        ))}
      </div>
    </div>
  );
}
