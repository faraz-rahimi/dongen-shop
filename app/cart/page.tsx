import type { Metadata } from "next";
import { CartPage } from "@/app/_components/cart/CartPage";
import { Header } from "@/app/_components/header/Header";

export const metadata: Metadata = {
  title: "سبد خرید | دانجن شاپ",
  description: "محصولات انتخاب‌شده و جمع سفارش در سبد خرید دانجن شاپ",
};

export default function CartRoutePage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <CartPage />
      </main>
    </>
  );
}
