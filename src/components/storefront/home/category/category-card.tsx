import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { StorefrontCategory } from "@/features/catalog/constants";

interface CategoryCardProps {
  category: StorefrontCategory;
  className?: string;
}

function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={category.href}
      data-slot="category-card"
      data-category={category.id}
      className={cn(
        "group relative block aspect-4/5",
        "overflow-hidden bg-muted",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        className,
      )}
    >
      <Image
        src={category.image.src}
        alt={category.image.alt}
        fill
        sizes="(max-width: 1023px) 50vw, 25vw"
        className={cn(
          "object-cover",
          "transition-transform duration-700 ease-out",
          "motion-safe:group-hover:scale-105",
        )}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"
      />

      <div
        data-slot="category-card-content"
        className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6 lg:p-7"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-2xl sm:text-3xl">{category.name}</h3>

          <ArrowUpRightIcon
            aria-hidden="true"
            className={cn(
              "size-5 shrink-0",
              "transition-transform duration-300",
              "motion-safe:group-hover:translate-x-1",
              "motion-safe:group-hover:-translate-y-1",
            )}
          />
        </div>

        <p className="mt-2 text-xs leading-relaxed text-white/90 sm:text-sm">
          {category.description}
        </p>
      </div>
    </Link>
  );
}

export default CategoryCard;
