"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { STOREFRONT_CONFIG } from "@/config/storefront";

interface DesktopNavProps {
  isTransparent?: boolean;
  className?: string;
}

function DesktopNav({ isTransparent = false, className }: DesktopNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className={cn("hidden xl:flex items-center", className)}
    >
      <ul className="flex items-center gap-6">
        {STOREFRONT_CONFIG.navigation.map(({ label, href }) => {
          const isExact = pathname === href;
          const isActive = isExact || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isExact ? "page" : undefined}
                data-active={isActive}
                className={cn(
                  "group relative inline-flex min-h-11",
                  "items-center whitespace-nowrap",
                  "type-label",
                  isTransparent && "focus-on-dark",
                )}
              >
                {label}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-2",
                    "h-px bg-current",
                    "origin-left",
                    "transition-transform duration-200 ease-out",
                    "motion-reduce:transition-none",
                    "group-hover:scale-x-100",
                    "group-focus-visible:scale-x-100",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default DesktopNav;
