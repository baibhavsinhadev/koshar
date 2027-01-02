"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, ArrowUpRightIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { STOREFRONT_CONFIG } from "@/config/storefront";

import Wordmark from "@/components/shared/wordmark";
import CurrencySelector from "./currency-selector";
import AccountLink from "./account-link";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileNavProps {
  isTransparent?: boolean;
}

function MobileNav({ isTransparent = false }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className={cn(
            "inline-flex size-11 items-center",
            "justify-center xl:hidden",
            isTransparent && "focus-on-dark",
          )}
        >
          <MenuIcon className="size-6" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className={cn(
          "flex h-dvh w-screen max-w-none",
          "sm:max-w-none",
          "flex-col gap-0 overflow-y-auto",
          "border-0 bg-canvas p-0 text-ink",
          "motion-reduce:animate-none",
          "motion-reduce:transition-none",
          "[&>button]:hidden",
        )}
      >
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>

        <SheetDescription className="sr-only">
          Explore collections, editorial stories, heritage and account
          preferences.
        </SheetDescription>

        <div
          className={cn(
            "container-brand grid shrink-0",
            "h-(--koshar-header-height)",
            "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
            "items-center border-b border-neutral",
          )}
        >
          <SheetClose asChild>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="inline-flex size-11 items-center justify-center"
            >
              <XIcon className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </SheetClose>

          <Wordmark size="md" linked={false} />
          <div />
        </div>

        <div className="container-brand flex flex-1 flex-col py-10">
          <span className="type-label text-muted-ink">Explore KOSHĀR</span>

          <nav aria-label="Mobile navigation" className="mt-8">
            <ul className="flex flex-col gap-6">
              {STOREFRONT_CONFIG.navigation.map((item, index) => {
                const isExact = pathname === item.href;

                const isActive =
                  isExact || pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isExact ? "page" : undefined}
                      className={cn(
                        "group flex min-h-11",
                        "items-center gap-4",
                        isActive && "text-signature",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="type-meta text-muted-ink"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={cn(
                          "font-editorial text-4xl",
                          "leading-tight md:text-5xl",
                          isActive &&
                            "underline decoration-1 underline-offset-8",
                        )}
                      >
                        {item.label}
                      </span>

                      <ArrowUpRightIcon
                        className="ml-auto size-5"
                        strokeWidth={1.25}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-16">
            <div className="border-y border-neutral py-4">
              <div className="flex items-center justify-between">
                <SheetClose asChild>
                  <AccountLink />
                </SheetClose>

                <ArrowUpRightIcon
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="type-label text-muted-ink">Currency</span>
                <CurrencySelector />
              </div>
            </div>

            <p className="type-meta mt-6 max-w-xs text-muted-ink">
              Heritage, woven into contemporary form.
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
