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
