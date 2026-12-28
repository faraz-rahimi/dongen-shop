import { CartSkeleton } from "@/app/_components/cart/CartSkeleton";
import { HeaderSkeleton } from "@/app/_components/header/HeaderSkeleton";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <main className="flex-1 bg-background">
        <CartSkeleton />
      </main>
    </>
  );
}
