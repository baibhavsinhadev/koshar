import { cn } from "@/lib/utils";

import { BRAND_PROMISES } from "@/features/home/constants";

interface BrandPromiseProps {
  className?: string;
}

function BrandPromise({ className }: BrandPromiseProps) {
  return (
    <section
      data-slot="brand-promise"
      aria-labelledby="brand-promise-heading"
      className={cn("bg-muted/30 py-16 sm:py-20 lg:py-24", className)}
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12">
        <header className="mx-auto mb-12 max-w-2xl space-y-4 text-center">
          <p className="text-xs font-medium tracking-wordmark text-muted-foreground uppercase">
            Our Philosophy
          </p>

          <h2
            id="brand-promise-heading"
            className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            The KOSHĀR Promise
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Thoughtfulness in every detail.
          </p>
        </header>

        <ul
          data-slot="brand-promise-grid"
          className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-8"
        >
          {BRAND_PROMISES.map((promise) => {
            const Icon = promise.icon;

            return (
              <li
                key={promise.id}
                data-slot="brand-promise-item"
                className="flex flex-col items-center space-y-4 text-center"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="size-9 text-foreground/70 sm:size-10"
                />

                <h3 className="font-serif text-lg leading-snug sm:text-xl">
                  {promise.title}
                </h3>

                <p className="max-w-55 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {promise.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default BrandPromise;
