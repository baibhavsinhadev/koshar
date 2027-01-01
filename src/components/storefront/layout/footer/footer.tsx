import Link from "next/link";

import { FOOTER_CONFIG } from "@/config/footer";
import { STOREFRONT_CONFIG } from "@/config/storefront";
import Wordmark from "@/components/shared/wordmark";

import ArchiveForm from "./archive-form";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-slot="storefront-footer" className="bg-signature text-canvas">
      <div className="container-brand section-md">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          <div>
            <h2 className="type-label font-sans text-canvas">Client Care</h2>

            <nav aria-label="Client care" className="mt-6">
              <ul className="space-y-4">
                {FOOTER_CONFIG.clientCare.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={[
                        "text-body-sm text-neutral",
                        "transition-colors hover:text-canvas",
                        "hover:underline underline-offset-4",
                        "focus-on-dark",
                        "motion-reduce:transition-none",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="type-label font-sans text-canvas">
              {FOOTER_CONFIG.archive.title}
            </h2>

            <p className="mt-6 max-w-xs text-body-sm text-neutral">
              {FOOTER_CONFIG.archive.description}
            </p>

            <ArchiveForm />
          </div>

          <div>
            <h2 className="type-label font-sans text-canvas">
              {FOOTER_CONFIG.origin.title}
            </h2>

            <p className="mt-6 max-w-xs text-body-sm text-neutral">
              {FOOTER_CONFIG.origin.description}
            </p>

            <p className="type-meta mt-6 leading-relaxed text-neutral">
              {FOOTER_CONFIG.origin.regions.join(" · ")}
            </p>

            <span className="divider-foil mt-6" aria-hidden="true" />
          </div>
        </div>

        <div className="flex justify-center py-16 md:py-24 lg:py-32">
          <Wordmark
            size="xl"
            className={[
              "text-[clamp(2.25rem,9vw,10rem)]",
              "md:text-[clamp(4rem,9vw,10rem)]",
              "lg:text-[clamp(5rem,9vw,10rem)]",
              "tracking-[0.18em]",
              "focus-on-dark",
            ].join(" ")}
          />
        </div>

        <div className="border-t border-foil/40 pt-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="type-meta text-neutral">
              © {year} {STOREFRONT_CONFIG.brand.name}
            </p>

            <nav aria-label="Legal navigation">
              <ul className="flex flex-wrap items-center gap-6">
                {FOOTER_CONFIG.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-neutral hover:text-canvas hover:underline focus-on-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p className="mt-5 text-caption text-neutral">
            An independent concept project.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
