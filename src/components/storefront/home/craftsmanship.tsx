import Image from "next/image";

import { cn } from "@/lib/utils";

interface CraftsmanshipProps {
  className?: string;
}

function Craftsmanship({ className }: CraftsmanshipProps) {
  return (
    <section
      data-slot="craftsmanship"
      aria-labelledby="craftsmanship-heading"
      className={cn("bg-background py-16 sm:py-20 lg:py-28", className)}
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12">
        <div className="grid items-stretch lg:grid-cols-2">
          <div
            data-slot="craftsmanship-media"
            className="relative aspect-4/3 overflow-hidden bg-muted sm:aspect-5/4 lg:aspect-auto lg:min-h-150"
          >
            <Image
              src="/images/editorial/craftsmanship.webp"
              alt="Artisan weaving intricate silk threads on a traditional wooden handloom"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div
            data-slot="craftsmanship-content"
            className="flex items-center bg-muted/40 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 xl:px-24"
          >
            <div className="max-w-lg space-y-6">
              <p className="text-xs font-medium tracking-wordmark text-muted-foreground uppercase">
                The Art of Weaving
              </p>

              <h2
                id="craftsmanship-heading"
                className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl"
              >
                Every Thread
                <br />
                Has a Story.
              </h2>

              <div aria-hidden="true" className="h-px w-12 bg-foreground/30" />

              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  In the quiet rhythm of the loom, tradition finds its
                  expression. Every texture carries a memory, every motif a
                  language of its own.
                </p>

                <p>
                  KOSHĀR draws inspiration from India&apos;s rich textile
                  heritage, bringing its timeless beauty into contemporary
                  living.
                </p>
              </div>

              <p className="pt-2 font-serif text-lg italic">
                Rooted in heritage. Woven for today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Craftsmanship;
