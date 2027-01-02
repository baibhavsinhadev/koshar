"use client";

import { useEffect } from "react";

import useCurrencyStore from "@/stores/currency-store";

function StorefrontHydration() {
  useEffect(() => {
    async function initializeCurrency() {
      await useCurrencyStore.persist.rehydrate();
      await useCurrencyStore.getState().loadExchangeRates();
    }

    void initializeCurrency;
  }, []);

  return null;
}

export default StorefrontHydration;
