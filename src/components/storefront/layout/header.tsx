"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { STOREFRONT_CONFIG } from "@/config/storefront";
import useScrolled from "@/hooks/use-scrolled";
import Wordmark from "@/components/shared/wordmark";
import DesktopNav from "./desktop-nav";
import CurrencySelector from "./currency-selector";

function Header() {
  const pathname = usePathname();
  const isScrolled = useScrolled(STOREFRONT_CONFIG.header.scrollThreshold);

  const isHomepage = pathname === "/";
  const isTransparent = isHomepage && !isScrolled;

  return (
    <header
      data-slot="storefront-header"
      data-state={isTransparent ? "transparent" : "solid"}
      className={cn(
        "sticky top-0 z-50 w-full",
        "h-(--koshar-header-height)",
        "border-b transition-colors duration-300 ease-out",
        "motion-reduce:transition-none",

        isTransparent
          ? [
              "border-transparent",
              "bg-transparent text-canvas",
              "-mb-(--koshar-header-height)",
            ]
          : [
              "border-neutral",
              "bg-canvas text-ink",
              isHomepage && "-mb-(--koshar-header-height)",
            ],
      )}
    >
      <div className="container-brand h-full">
        <div
          className={cn(
            "grid h-full items-center",
            "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
            "gap-4",
          )}
        >
          {/* Left — Desktop Navigation / Mobile Menu */}
          <div className="flex min-w-0 items-center justify-start">
            <DesktopNav isTransparent={isTransparent} />
          </div>

          {/* Center — Brand Wordmark */}
          <div className="flex items-center justify-center">
            <Wordmark className={cn(isTransparent && "focus-on-dark")} />
          </div>

          {/* Right — Currency, Account and Bag */}
          <div className="flex min-w-0 items-center justify-end">
            <CurrencySelector
              isTransparent={isTransparent}
              className="hidden xl:inline-flex"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
