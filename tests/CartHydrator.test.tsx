import { render, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CART_STORAGE_KEY, useCartStore } from "@/app/store/cartStore";
import { CartHydrator } from "@/app/_components/cart/CartHydrator";

describe("CartHydrator", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
  });

  it("loads the saved guest cart from localStorage after mount", async () => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        state: { items: { "lucky-clover-keychain": 2 } },
        version: 1,
      }),
    );

    render(<CartHydrator />);

    await waitFor(() => {
      expect(useCartStore.getState().items).toEqual({
        "lucky-clover-keychain": 2,
      });
    });
  });
});
