"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { STOREFRONT_CONFIG } from "@/config/storefront";
import useScrolled from "@/hooks/use-scrolled";
import Wordmark from "@/components/shared/wordmark";
import DesktopNav from "./desktop-nav";
import HeaderActions from "./header-actions";
import MobileNav from "./mobile-nav";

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
        "sticky top-0 z-50 isolate w-full",
        "h-(--koshar-header-height)",
        "transition-colors duration-250",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-reduce:transition-none",
        isHomepage && "-mb-(--koshar-header-height)",
        isTransparent ? "text-canvas" : "text-ink",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-canvas border-b border-neutral",
          "transition-opacity duration-350",
          "ease-[cubic-bezier(0.22,1,0.36,1)]",
          "motion-reduce:transition-none",

          isTransparent ? "opacity-0" : "opacity-100",
        )}
      />

      {/* Navigation Content */}
      <div className="container-brand relative z-10 h-full">
        <div
          className={cn(
            "grid h-full items-center",
            "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
            "gap-1 sm:gap-4",
          )}
        >
          {/* Left — Desktop Navigation / Mobile Menu */}
          <div className="flex min-w-0 items-center justify-start">
            <DesktopNav isTransparent={isTransparent} />
            <MobileNav isTransparent={isTransparent} />
          </div>

          {/* Center — Brand Wordmark */}
          <div className="flex items-center justify-center">
            <Wordmark className={cn(isTransparent && "focus-on-dark")} />
          </div>

          {/* Right — Currency, Account and Bag */}
          <HeaderActions isTransparent={isTransparent} bagCount={0} />
        </div>
      </div>
    </header>
  );
}

export default Header;
