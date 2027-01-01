"use client";

import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { CURRENCY_CONFIG } from "@/config/currency";
import { STOREFRONT_CONFIG, type Currency } from "@/config/storefront";

import useCurrencyStore from "@/stores/currency-store";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CurrencySelectorProps {
  isTransparent?: boolean;
  className?: string;
}

function CurrencySelector({
  isTransparent = false,
  className,
}: CurrencySelectorProps) {
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);

  function handleCurrencyChange(value: string) {
    if (STOREFRONT_CONFIG.currencies.includes(value as Currency)) {
      setCurrency(value as Currency);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Select currency, current currency ${currency}`}
        className={cn(
          "inline-flex min-h-11 items-center gap-1.5",
          "type-label cursor-pointer",
          "whitespace-nowrap",
          isTransparent && "focus-on-dark",
          className,
        )}
      >
        {currency}

        <ChevronDownIcon className="size-3" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className={cn(
          "w-60 rounded-none",
          "border-neutral bg-canvas text-ink",
          "p-2 shadow-sm",
        )}
      >
        <DropdownMenuLabel className="type-label px-3 py-3 text-muted-ink">
          Select Currency
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuRadioGroup
          value={currency}
          onValueChange={handleCurrencyChange}
        >
          {STOREFRONT_CONFIG.currencies.map((code) => {
            const details = CURRENCY_CONFIG[code];

            return (
              <DropdownMenuRadioItem
                key={code}
                value={code}
                className={cn(
                  "min-h-12 cursor-pointer rounded-none",
                  "focus:bg-neutral focus:text-ink",
                )}
              >
                <div className="flex items-center gap-3">
                  <span>{details.symbol}</span>

                  <div className="flex flex-col">
                    <span className="w-5 text-center text-base">
                      {details.symbol}
                    </span>

                    <div className="flex flex-col">
                      <span className="type-label">{code}</span>

                      <span className="text-caption text-muted-ink">
                        {details.name}
                      </span>
                    </div>
                  </div>
                </div>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default CurrencySelector;
