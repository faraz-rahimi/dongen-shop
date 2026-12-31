import { categories } from "@/app/_data/categories";
import { CategoryCard } from "./CategoryCard";

export function CategoriesSection() {
  return (
    <section className="bg-background py-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 px-3 sm:mb-6 sm:px-4">
          <span className="text-[clamp(0.72rem,3.1vw,0.875rem)] font-bold text-emerald-700 dark:text-emerald-400">
            دنبال چه چیزی می‌گردی؟
          </span>
          <h2 className="mt-1.5 text-[clamp(1.35rem,5.8vw,1.875rem)] font-black leading-tight text-emerald-950 dark:text-emerald-50 sm:mt-2">
            دسته‌بندی‌ها
          </h2>
        </div>

        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-3 scroll-smooth px-3 pb-3 [scrollbar-width:none] sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:scroll-px-4 sm:px-4 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <div
              className="w-[42%] min-[420px]:w-[30%] sm:w-auto sm:shrink"
              key={category.id}
            >
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
