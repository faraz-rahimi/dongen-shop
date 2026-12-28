import { HeaderSkeleton } from "@/app/_components/header/HeaderSkeleton";
import { ProductDetailSkeleton } from "@/app/_components/products/ProductDetailSkeleton";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <ProductDetailSkeleton />
    </>
  );
}
