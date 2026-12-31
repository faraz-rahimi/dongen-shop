import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/app/_components/header/Header";
import { ProductDetail } from "@/app/_components/products/ProductDetail";
import { products } from "@/app/_data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return { title: "محصول پیدا نشد | دانجن شاپ" };
  }

  return {
    title: `${product.name} | دانجن شاپ`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <ProductDetail product={product} />
    </>
  );
}
