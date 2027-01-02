import { BRAND_THESIS } from "@/config/brand-thesis";

function BrandThesis() {
  return (
    <section
      aria-labelledby="brand-thesis-heading"
      data-slot="brand-thesis"
      className="section-md bg-canvas text-ink"
    >
      <div className="container-narrow max-w-6xl">
        <div
          className={[
            "flex flex-col items-center",
            "gap-brand-lg text-center",
            "md:gap-brand-xl",
          ].join(" ")}
        >
          <p className="type-label text-muted-ink">{BRAND_THESIS.eyebrow}</p>

          <h2
            id="brand-thesis-heading"
            className="font-editorial text-h1 font-normal tracking-editorial"
          >
            <span className="block">{BRAND_THESIS.headline.opening}</span>

            <span className="mt-brand-sm block">
              {BRAND_THESIS.headline.statement}{" "}
              <span className="italic text-muted-ink">
                {BRAND_THESIS.headline.accent}
              </span>
            </span>
          </h2>

          <div aria-hidden="true" className="h-px w-12 bg-foil" />

          <p className="type-prose max-w-[52ch] text-muted-ink">
            {BRAND_THESIS.description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default BrandThesis;
