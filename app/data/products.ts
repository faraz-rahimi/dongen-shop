import { categories } from "./categories";
import productsData from "./products.json";

export type ProductCategory = (typeof categories)[number]["name"];

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  badge?: string;
};

// Dummy data until the database is connected.
export const products = productsData as Product[];

export type ProductFilters = {
  categories: readonly ProductCategory[];
  minPrice: number;
  maxPrice: number;
};

// Filtering logic lives here so it can be moved to the database layer later.
export function filterProducts(
  allProducts: readonly Product[],
  { categories: selectedCategories, minPrice, maxPrice }: ProductFilters,
): Product[] {
  return allProducts.filter((product) => {
    const inCategory = selectedCategories.includes(product.category);
    const inPriceRange =
      product.price >= minPrice && product.price <= maxPrice;

    return inCategory && inPriceRange;
  });
}
