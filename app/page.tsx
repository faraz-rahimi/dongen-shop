import { CategoriesSection } from "./_components/categories/CategoriesSection";
import { Header } from "./_components/header/Header";
import { Hero } from "./_components/hero/Hero";
import { ProductsSection } from "./_components/products/ProductsMainPage";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoriesSection />
        <ProductsSection />
      </main>
    </>
  );
}
