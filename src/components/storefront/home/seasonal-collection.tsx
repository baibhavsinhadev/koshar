/* eslint-disable jsx-a11y/alt-text */
import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { SEASONAL_CAMPAIGN } from "@/features/home/constants";

interface SeasonalCollectionProps {
  className?: string;
}

function SeasonalCollection({ className }: SeasonalCollectionProps) {
  const campaign = SEASONAL_CAMPAIGN;

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: campaign.images.desktop,
    alt: campaign.images.alt,
    width: 1920,
    height: 1080,
    sizes: "100vw",
  });

  const { props: mobileImageProps } = getImageProps({
    src: campaign.images.mobile,
    alt: campaign.images.alt,
    width: 1200,
    height: 1600,
    sizes: "100vw",
    loading: "lazy",
  });

  return (
    <section
      data-slot="seasonal-collection"
      data-season={campaign.season}
      aria-labelledby="seasonal-collection-heading"
      className={cn(
        "relative isolate overflow-hidden bg-neutral-900",
        "min-h-150 sm:min-h-160 lg:min-h-170",
        "flex items-end lg:items-center",
        className,
      )}
    >
      <picture
        data-slot="seasonal-collection-media"
        className="absolute inset-0 -z-20"
      >
        <source
          media="(min-width: 1024px)"
          srcSet={desktopSrcSet}
          sizes="100vw"
        />

        <img
          {...mobileImageProps}
          className="size-full object-cover object-center"
        />
      </picture>

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10",
          "bg-linear-to-t from-black/90 via-black/25 to-transparent",
          "lg:bg-linear-to-r lg:from-black/80 lg:via-black/30 lg:to-transparent",
        )}
      />

      <div className="mx-auto w-full max-w-360 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
        <div
          data-slot="seasonal-collection-content"
          className="max-w-xl space-y-6 text-white"
        >
          <p className="text-xs font-medium tracking-wordmark text-white/80 uppercase">
            {campaign.eyebrow}
          </p>

          <h2
            id="seasonal-collection-heading"
            className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl"
          >
            {campaign.title}
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            {campaign.description}
          </p>

          <div className="pt-3">
            <Link
              href={campaign.cta.href}
              className={cn(
                "group inline-flex min-h-12 items-center justify-center gap-4",
                "border border-white/80 px-7 py-3.5",
                "text-xs font-medium tracking-[0.16em] uppercase",
                "transition-colors duration-300",
                "hover:bg-white hover:text-neutral-900",
                "focus-visible:outline-2 focus-visible:outline-offset-4",
              )}
            >
              {campaign.cta.label}

              <ArrowUpRightIcon
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-300",
                  "motion-safe:group-hover:translate-x-0.5",
                  "motion-safe:group-hover:-translate-y-0.5",
                )}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SeasonalCollection;
