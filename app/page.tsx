import { CategoriesSection } from "./_components/categories/CategoriesSection";
import { Footer } from "./_components/footer/Footer";
import { Header } from "./_components/header/Header";
import { Hero } from "./_components/hero/Hero";
import { ProductsSection } from "./_components/products/ProductsMainPage";
import { BackToTopButton } from "./_components/ui/BackToTopButton";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoriesSection />
        <ProductsSection />
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}
