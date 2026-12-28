import { beforeEach, describe, expect, it } from "vitest";
import {
  CART_STORAGE_KEY,
  selectTotalQuantity,
  useCartStore,
} from "@/app/store/cartStore";

describe("useCartStore", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
  });

  it("adds a product and increments its quantity", () => {
    const store = useCartStore.getState();

    store.addItem("lucky-clover-keychain");
    useCartStore.getState().addItem("lucky-clover-keychain");
    useCartStore.getState().incrementItem("lucky-clover-keychain");

    expect(useCartStore.getState().items).toEqual({
      "lucky-clover-keychain": 3,
    });
  });

  it("decrements a product and removes it when the quantity reaches zero", () => {
    useCartStore.setState({ items: { "lucky-clover-keychain": 2 } });

    useCartStore.getState().decrementItem("lucky-clover-keychain");
    expect(useCartStore.getState().items).toEqual({
      "lucky-clover-keychain": 1,
    });

    useCartStore.getState().decrementItem("lucky-clover-keychain");
    expect(useCartStore.getState().items).toEqual({});
  });

  it("persists only cart items to localStorage", () => {
    useCartStore.getState().addItem("lucky-clover-keychain");
    useCartStore.getState().addItem("lucky-clover-keychain");
    useCartStore.getState().addItem("star-phone-charm");

    const storedValue = localStorage.getItem(CART_STORAGE_KEY);
    expect(storedValue).not.toBeNull();

    const stored = JSON.parse(storedValue ?? "{}");
    expect(stored.state).toEqual({
      items: {
        "lucky-clover-keychain": 2,
        "star-phone-charm": 1,
      },
    });
    expect(stored.version).toBe(1);
  });

  it("rehydrates persisted items from localStorage", async () => {
    useCartStore.getState().addItem("lucky-clover-keychain");
    useCartStore.getState().addItem("lucky-clover-keychain");
    const storedValue = localStorage.getItem(CART_STORAGE_KEY);

    // Reset the in-memory state (which also clears storage), then restore the
    // saved value to simulate a fresh page load.
    useCartStore.setState({ items: {} });
    expect(useCartStore.getState().items).toEqual({});
    localStorage.setItem(CART_STORAGE_KEY, storedValue ?? "");

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual({
      "lucky-clover-keychain": 2,
    });
  });

  it("drops invalid quantities from stored data during rehydration", async () => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        state: {
          items: {
            valid: 2,
            fractional: 1.8,
            zero: 0,
            negative: -3,
            text: "4",
            missing: null,
          },
        },
        version: 1,
      }),
    );

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual({
      valid: 2,
      fractional: 1,
    });
  });

  it("handles corrupted stored data during rehydration", async () => {
    localStorage.setItem(CART_STORAGE_KEY, "{not-valid-json");

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual({});
  });

  it("counts the total quantity of all products", () => {
    expect(
      selectTotalQuantity({
        items: { "lucky-clover-keychain": 2, "star-phone-charm": 3 },
      }),
    ).toBe(5);
    expect(selectTotalQuantity({ items: {} })).toBe(0);
  });

  it("clears all items", () => {
    useCartStore.setState({
      items: { "lucky-clover-keychain": 2, "star-phone-charm": 1 },
    });

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toEqual({});
  });
});
