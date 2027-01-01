import type { ReactNode } from "react";

import { SkipLink } from "@/components/shared/skip-link";

interface StorefrontLayoutProps {
  children: ReactNode;
}

export default function StorefrontLayout({ children }: StorefrontLayoutProps) {
  return (
    <div data-layout="storefront" className="flex min-h-dvh flex-col">
      <SkipLink />

      {/* Global Header */}

      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      {/* Global Footer */}
    </div>
  );
}
