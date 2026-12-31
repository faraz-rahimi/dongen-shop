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

// O(n) linear search over products; matches either the product name or category.
export function searchProducts(
  allProducts: readonly Product[],
  query: string,
): Product[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("fa-IR");
  if (!normalizedQuery) return [];

  const matches: Product[] = [];
  for (const product of allProducts) {
    const nameMatches = product.name
      .toLocaleLowerCase("fa-IR")
      .includes(normalizedQuery);
    const categoryMatches = product.category
      .toLocaleLowerCase("fa-IR")
      .includes(normalizedQuery);

    if (nameMatches || categoryMatches) {
      matches.push(product);
    }
  }

  return matches;
}
