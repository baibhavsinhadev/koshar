"use client";

import { useEffect } from "react";

import useCurrencyStore from "@/stores/currency-store";

function StorefrontHydration() {
  useEffect(() => {
    void useCurrencyStore.persist.rehydrate();
  }, []);

  return null;
}

export default StorefrontHydration;
