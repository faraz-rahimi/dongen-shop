import { CategoriesSkeleton } from "./_components/categories/CategoriesSkeleton";
import { HeaderSkeleton } from "./_components/header/HeaderSkeleton";
import { HeroSkeleton } from "./_components/hero/HeroSkeleton";
import { ProductsSkeleton } from "./_components/products/ProductsSkeleton";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <main className="flex-1">
        <HeroSkeleton />
        <CategoriesSkeleton />
        <ProductsSkeleton />
      </main>
    </>
  );
}
