"use client";

import { create } from "zustand";
import { persist, type PersistStorage, type StorageValue } from "zustand/middleware";

export const CART_STORAGE_KEY = "dongen-shop-cart";

export type CartItems = Record<string, number>;

export type CartStore = {
  items: CartItems;
  addItem: (productId: string) => void;
  incrementItem: (productId: string, amount?: number) => void;
  decrementItem: (productId: string, amount?: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

type PersistedCart = {
  items: CartItems;
};

// Custom storage safely handles SSR, private browsing and corrupted values.
const cartStorage: PersistStorage<PersistedCart> = {
  getItem: (name) => {
    if (typeof window === "undefined") return null;

    try {
      const storedValue = window.localStorage.getItem(name);
      if (!storedValue) return null;
      return JSON.parse(storedValue) as StorageValue<PersistedCart>;
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(name, JSON.stringify(value));
    } catch {
      // Ignore storage errors (e.g. quota exceeded or private browsing).
    }
  },
  removeItem: (name) => {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.removeItem(name);
    } catch {
      // Ignore storage errors.
    }
  },
};

export function selectTotalQuantity(state: { items: CartItems }) {
  let total = 0;
  for (const quantity of Object.values(state.items)) {
    total += quantity;
  }
  return total;
}

function sanitizeCartItems(value: unknown): CartItems {
  if (!value || typeof value !== "object") return {};

  const items: CartItems = {};
  for (const [productId, quantity] of Object.entries(value)) {
    if (
      typeof quantity === "number" &&
      Number.isFinite(quantity) &&
      quantity >= 1
    ) {
      items[productId] = Math.floor(quantity);
    }
  }

  return items;
}

// Guest cart state is kept in Zustand and persisted to localStorage.
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: {},
      addItem: (productId) =>
        set((state) => ({
          items: {
            ...state.items,
            [productId]: (state.items[productId] ?? 0) + 1,
          },
        })),
      incrementItem: (productId, amount = 1) =>
        set((state) => {
          const safeAmount = Math.max(1, Math.floor(amount));
          return {
            items: {
              ...state.items,
              [productId]: (state.items[productId] ?? 0) + safeAmount,
            },
          };
        }),
      decrementItem: (productId, amount = 1) =>
        set((state) => {
          const safeAmount = Math.max(1, Math.floor(amount));
          const nextQuantity = (state.items[productId] ?? 0) - safeAmount;

          if (nextQuantity > 0) {
            return {
              items: {
                ...state.items,
                [productId]: nextQuantity,
              },
            };
          }

          const nextItems = { ...state.items };
          delete nextItems[productId];
          return { items: nextItems };
        }),
      removeItem: (productId) =>
        set((state) => {
          const nextItems = { ...state.items };
          delete nextItems[productId];
          return { items: nextItems };
        }),
      clearCart: () => set({ items: {} }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      // Hydration is triggered on the client after mount to avoid SSR mismatches.
      skipHydration: true,
      storage: cartStorage,
      partialize: (state) => ({ items: state.items }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        items: sanitizeCartItems(
          (persistedState as { items?: unknown } | undefined)?.items,
        ),
      }),
    },
  ),
);
