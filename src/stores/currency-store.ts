"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { STOREFRONT_CONFIG, type Currency } from "@/config/storefront";

interface CurrencyState {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  resetCurrency: () => void;
}

const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: STOREFRONT_CONFIG.defaultCurrency,

      setCurrency: (currency) => set({ currency }),

      resetCurrency: () => {
        set({ currency: STOREFRONT_CONFIG.defaultCurrency });
      },
    }),
    {
      name: "koshar-currency",
      version: 1,
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({ currency: state.currency }),

      skipHydration: true,
    },
  ),
);

export default useCurrencyStore;
