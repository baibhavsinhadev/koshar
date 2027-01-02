import { cn } from "@/lib/utils";

import CategoryCard from "./category-card";

import { STOREFRONT_CATEGORIES } from "@/features/catalog/constants";

interface ShopByCategoryProps {
  className?: string;
}

function ShopByCategory({ className }: ShopByCategoryProps) {
  return (
    <section
      data-slot="shop-by-category"
      aria-labelledby="shop-by-category-heading"
      className={cn("bg-muted/30 py-16 sm:py-20 lg:py-28", className)}
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12">
        <header
          data-slot="shop-by-category-header"
          className="mx-auto mb-10 max-w-2xl space-y-4 text-center sm:mb-14"
        >
          <p className="text-xs font-medium tracking-wordmark text-muted-foreground uppercase">
            Discover KOSHĀR
          </p>

          <h2
            id="shop-by-category-heading"
            className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            A World of Woven Stories
          </h2>

          <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the many expressions of Indian textile artistry, from
            timeless attire to thoughtfully woven spaces.
          </p>
        </header>

        <div
          data-slot="shop-by-category-grid"
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {STOREFRONT_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShopByCategory;
