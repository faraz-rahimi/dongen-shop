import productsData from "./products.json";

export const productCategories = [
  "آویز کلید",
  "گوشواره",
  "گردنبند",
  "آویز موبایل",
  "دستبند",
] as const;

export type ProductCategory = (typeof productCategories)[number];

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
