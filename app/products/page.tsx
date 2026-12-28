import type { Metadata } from "next";
import { Header } from "../_components/header/Header";
import { ProductsPageContent } from "../_components/products/ProductsPageContent";

export const metadata: Metadata = {
  title: "محصولات | دنجن شاپ",
  description: "همهٔ محصولات دنجن شاپ به تفکیک دسته‌بندی",
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <ProductsPageContent />
      </main>
    </>
  );
}
