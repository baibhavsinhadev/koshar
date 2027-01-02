import { MailIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import NewsletterForm from "@/components/shared/newsletter-form";

interface NewsletterProps {
  className?: string;
}

function Newsletter({ className }: NewsletterProps) {
  return (
    <section
      data-slot="newsletter"
      aria-labelledby="newsletter-heading"
      className={cn(
        "border-t border-border",
        "bg-muted/50 py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl space-y-7 text-center">
          <MailIcon
            aria-hidden="true"
            strokeWidth={1.25}
            className="mx-auto size-9 text-foreground/70"
          />

          <header className="space-y-4">
            <p className="text-xs font-medium tracking-wordmark text-muted-foreground uppercase">
              Letters from KOSHĀR
            </p>

            <h2
              id="newsletter-heading"
              className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
            >
              Stay Woven With Us.
            </h2>

            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Seasonal collections, stories of craft and thoughtful inspiration,
              delivered to your inbox.
            </p>
          </header>

          <NewsletterForm />

          <p className="text-xs leading-relaxed text-muted-foreground">
            A little inspiration, never unnecessary noise.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
