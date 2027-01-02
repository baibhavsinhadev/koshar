"use client";

import { EXCHANGE_RATE_CONFIG, SUPPORTED_CURRENCIES } from "@/config/currency";
import { Currency, STOREFRONT_CONFIG } from "@/config/storefront";
import { ExchangeRateSnapshot, ExchangeRateStatus } from "@/types/currency";
import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CurrencyState {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  resetCurrency: () => void;

  snapshot: ExchangeRateSnapshot | null;
  status: ExchangeRateStatus;
  error: string | null;

  loadExchangeRates: (force?: boolean) => Promise<void>;
}

function isValidSnapshot(value: unknown): value is ExchangeRateSnapshot {
  if (typeof value !== "object" || value === null) return false;

  const snapshot = value as Partial<ExchangeRateSnapshot>;

  if (
    snapshot.base !== EXCHANGE_RATE_CONFIG.baseCurrency ||
    typeof snapshot.fetchedAt !== "string" ||
    !Number.isFinite(Date.parse(snapshot.fetchedAt)) ||
    !snapshot.rates ||
    !snapshot.dates
  ) {
    return false;
  }

  return (
    snapshot.rates.INR === 1 &&
    SUPPORTED_CURRENCIES.every((currency) => {
      const rate = snapshot.rates?.[currency];
      return typeof rate === "number" && Number.isFinite(rate) && rate > 0;
    })
  );
}

function isSnapshotFresh(snapshot: ExchangeRateSnapshot | null): boolean {
  if (!isValidSnapshot(snapshot)) return false;

  const age = Date.now() - Date.parse(snapshot.fetchedAt);
  const maxAge = EXCHANGE_RATE_CONFIG.cacheDuration * 1000;

  return age >= 0 && age < maxAge;
}

const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set, get) => ({
      currency: STOREFRONT_CONFIG.defaultCurrency,

      snapshot: null,
      status: "idle",
      error: null,

      setCurrency: (currency) => {
        if (!SUPPORTED_CURRENCIES.includes(currency)) return;

        set({ currency });
        void get().loadExchangeRates();
      },

      resetCurrency: () => {
        set({ currency: STOREFRONT_CONFIG.defaultCurrency });
      },

      loadExchangeRates: async (force = false) => {
        const { snapshot, status } = get();

        if (status === "loading") return;

        if (!force && isSnapshotFresh(snapshot)) {
          set({ status: "ready", error: null });
          return;
        }

        set({ status: "loading", error: null });

        try {
          const { data } = await axios.get<unknown>("/api/exchange-rates", {
            timeout: 12000,
            headers: { Accept: "application/json" },
          });

          if (!isValidSnapshot(data)) {
            throw new Error("Invalid exchange rate snapshot");
          }

          set({
            snapshot: data,
            status: isSnapshotFresh(data) ? "ready" : "stale",
            error: null,
          });
        } catch (error) {
          const previousSnapshot = get().snapshot;
          const hasValidSnapshot = isValidSnapshot(previousSnapshot);

          set({
            snapshot: hasValidSnapshot ? previousSnapshot : null,
            status: hasValidSnapshot ? "stale" : "error",
            error: "Exchange rates are temporarily unavailable",
          });

          console.error("[Currency Store]", error);
        }
      },
    }),
    {
      name: "koshar-currency",
      version: 2,
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        currency: state.currency,
        snapshot: state.snapshot,
      }),

      migrate: (persistedState) => {
        const previous = persistedState as Partial<CurrencyState> | null;

        return {
          currency:
            previous?.currency &&
            SUPPORTED_CURRENCIES.includes(previous.currency)
              ? previous.currency
              : STOREFRONT_CONFIG.defaultCurrency,

          snapshot: isValidSnapshot(previous?.snapshot)
            ? previous.snapshot
            : null,
        };
      },

      skipHydration: true,
    },
  ),
);

export default useCurrencyStore;
