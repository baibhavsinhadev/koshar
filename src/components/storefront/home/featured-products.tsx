import Link from "next/link";

import { cn } from "@/lib/utils";

import ProductCard from "@/features/catalog/components/product/product-card";

import { FEATURED_PRODUCTS } from "@/features/catalog/mocks";

interface FeaturedProductsProps {
  className?: string;
}

function FeaturedProducts({ className }: FeaturedProductsProps) {
  if (FEATURED_PRODUCTS.length === 0) return null;

  return (
    <section
      data-slot="featured-products"
      aria-labelledby="featured-products-heading"
      className={cn("bg-background py-16 sm:py-20 lg:py-28", className)}
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12">
        <header
          data-slot="featured-products-header"
          className="mx-auto mb-10 max-w-2xl space-y-4 text-center sm:mb-14"
        >
          <p className="text-xs font-medium tracking-wordmark text-muted-foreground uppercase">
            The KOSHĀR Edit
          </p>

          <h2
            id="featured-products-heading"
            className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            Objects of Timeless Craft
          </h2>

          <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            A considered selection of textiles, rooted in tradition and
            reimagined for today.
          </p>
        </header>

        <div
          data-slot="featured-products-grid"
          className={cn(
            "grid grid-cols-2 gap-x-4 gap-y-10",
            "sm:gap-x-6 sm:gap-y-12",
            "md:grid-cols-3",
            "lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14",
          )}
        >
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <footer
          data-slot="featured-products-footer"
          className="mt-12 flex justify-center sm:mt-16"
        >
          <Link
            href="/shop"
            className={cn(
              "inline-flex min-h-12 items-center justify-center",
              "border border-foreground px-8 py-3.5",
              "text-xs font-medium tracking-[0.16em] uppercase",
              "transition-colors duration-300",
              "hover:bg-foreground hover:text-background",
              "focus-visible:outline-2 focus-visible:outline-offset-4",
            )}
          >
            Explore the Collection
          </Link>
        </footer>
      </div>
    </section>
  );
}

export default FeaturedProducts;
