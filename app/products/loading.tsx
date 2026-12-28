import { HeaderSkeleton } from "../_components/header/HeaderSkeleton";
import { ProductsPageSkeleton } from "../_components/products/ProductsPageSkeleton";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <main className="flex-1 bg-background">
        <ProductsPageSkeleton />
      </main>
    </>
  );
}
