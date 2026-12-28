import { describe, expect, it } from "vitest";
import { filterProducts, products, searchProducts } from "@/app/data/products";

describe("filterProducts", () => {
  it("returns all products when every category and price is allowed", () => {
    const minPrice = Math.min(...products.map((product) => product.price));
    const maxPrice = Math.max(...products.map((product) => product.price));

    const result = filterProducts(products, {
      categories: ["آویز کلید", "گوشواره", "گردنبند", "آویز موبایل", "دستبند"],
      minPrice,
      maxPrice,
    });

    expect(result).toHaveLength(products.length);
  });

  it("filters products by the selected categories", () => {
    const result = filterProducts(products, {
      categories: ["گوشواره"],
      minPrice: 155000,
      maxPrice: 520000,
    });

    expect(result).toHaveLength(10);
    expect(result.every((product) => product.category === "گوشواره")).toBe(
      true,
    );
  });

  it("filters products by price range inclusively", () => {
    const result = filterProducts(products, {
      categories: ["آویز کلید", "گوشواره", "گردنبند", "آویز موبایل", "دستبند"],
      minPrice: 190000,
      maxPrice: 210000,
    });

    expect(result.map((product) => product.id).sort()).toEqual(
      [
        "heart-phone-charm",
        "planet-phone-charm",
        "shooting-star-phone-charm",
      ].sort(),
    );
  });

  it("includes products exactly on the price boundaries", () => {
    const cheapest = filterProducts(products, {
      categories: ["آویز موبایل"],
      minPrice: 155000,
      maxPrice: 155000,
    });
    const mostExpensive = filterProducts(products, {
      categories: ["گردنبند"],
      minPrice: 520000,
      maxPrice: 520000,
    });

    expect(cheapest.map((product) => product.id)).toEqual(["star-phone-charm"]);
    expect(mostExpensive.map((product) => product.id)).toEqual([
      "turquoise-eye-necklace",
    ]);
  });

  it("combines category and price filters together", () => {
    const result = filterProducts(products, {
      categories: ["آویز موبایل"],
      minPrice: 180000,
      maxPrice: 200000,
    });

    expect(result).toHaveLength(4);
    expect(
      result.every(
        (product) =>
          product.category === "آویز موبایل" &&
          product.price >= 180000 &&
          product.price <= 200000,
      ),
    ).toBe(true);
  });

  it("returns an empty list when no category is selected", () => {
    expect(
      filterProducts(products, {
        categories: [],
        minPrice: 155000,
        maxPrice: 520000,
      }),
    ).toEqual([]);
  });

  it("returns an empty list when the price range has no matches", () => {
    expect(
      filterProducts(products, {
        categories: ["آویز موبایل"],
        minPrice: 500000,
        maxPrice: 520000,
      }),
    ).toEqual([]);
  });
});

describe("searchProducts", () => {
  it("returns an empty list for an empty query", () => {
    expect(searchProducts(products, "   ")).toEqual([]);
  });

  it("matches products by their name", () => {
    const result = searchProducts(products, "شبدر");

    expect(result.map((product) => product.id)).toContain(
      "lucky-clover-keychain",
    );
  });

  it("matches products by their category", () => {
    const result = searchProducts(products, "گوشواره");

    expect(result).toHaveLength(10);
    expect(result.every((product) => product.category === "گوشواره")).toBe(
      true,
    );
  });

  it("returns an empty list when nothing matches", () => {
    expect(searchProducts(products, "ناموجود")).toEqual([]);
  });
});
