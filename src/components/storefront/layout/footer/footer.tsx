import Link from "next/link";

import { FOOTER_CONFIG } from "@/config/footer";
import { STOREFRONT_CONFIG } from "@/config/storefront";
import Wordmark from "@/components/shared/wordmark";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-slot="storefront-footer" className="bg-signature text-canvas">
      <div className="container-brand pt-12 pb-6 md:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-16">
          <div>
            <Wordmark size="lg" className="focus-on-dark" />

            <p className="pl-[1.2em] mt-5 max-w-xs text-body-sm leading-relaxed text-neutral">
              Rooted in heritage. Woven for contemporary living.
            </p>
          </div>

          <div>
            <h2 className="type-label font-sans text-canvas">Client Care</h2>

            <nav aria-label="Client care" className="mt-5">
              <ul className="space-y-3">
                {FOOTER_CONFIG.clientCare.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-neutral transition-colors hover:text-canvas hover:underline underline-offset-4 focus-on-dark motion-reduce:transition-none"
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
              {FOOTER_CONFIG.origin.title}
            </h2>

            <p className="mt-5 max-w-xs text-body-sm leading-relaxed text-neutral">
              {FOOTER_CONFIG.origin.description}
            </p>

            <p className="type-meta mt-4 leading-relaxed text-neutral">
              {FOOTER_CONFIG.origin.regions.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-foil/30 pt-6 md:mt-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="type-meta text-neutral">
                © {year} {STOREFRONT_CONFIG.brand.name}
              </p>

              <p className="text-caption text-neutral">
                An independent concept project.
              </p>
            </div>

            <nav aria-label="Legal navigation">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {FOOTER_CONFIG.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-neutral transition-colors hover:text-canvas hover:underline underline-offset-4 focus-on-dark motion-reduce:transition-none"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
