"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "./cartStore";

// True once the persisted guest cart has been loaded on the client.
export function useCartHydrated() {
  // Always start false so server HTML and the first client render match.
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    function markHydrated() {
      if (active) setHydrated(true);
    }

    const unsubscribe =
      useCartStore.persist.onFinishHydration(markHydrated);

    if (useCartStore.persist.hasHydrated()) {
      markHydrated();
    }

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return hydrated;
}
