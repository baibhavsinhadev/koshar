import type { ReactNode } from "react";

import { SkipLink } from "@/components/shared/skip-link";

import Header from "@/components/storefront/layout/header/header";
import StorefrontHydration from "@/components/storefront/layout/storefront-hydration";
import Footer from "@/components/storefront/layout/footer/footer";

interface StorefrontLayoutProps {
  children: ReactNode;
}

export default function StorefrontLayout({ children }: StorefrontLayoutProps) {
  return (
    <div data-layout="storefront" className="flex min-h-dvh flex-col">
      <StorefrontHydration />
      <SkipLink />
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
