"use client";

import { useEffect } from "react";
import { useCartStore } from "@/app/_store/cartStore";

// Loads the persisted guest cart after mount so server and client HTML match.
export function CartHydrator() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  return null;
}
