import { FEATURED_CAMPAIGN } from "@/config/campaign";

function CampaignHero() {
  return (
    <section
      aria-labelledby="campaign-heading"
      data-slot="campaign-hero"
      className={[
        "relative isolate",
        "flex min-h-svh w-full",
        "flex-col items-center justify-center",
        "overflow-hidden",
        "bg-signature text-canvas",
      ].join(" ")}
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-signature">
        {/* Responsive imagery — Task 4 */}
      </div>

      <div
        aria-hidden="true"
        className={[
          "pointer-events-none",
          "absolute inset-0 z-10",
          "bg-linear-to-b",
          "from-black/30 via-transparent to-black/40",
        ].join(" ")}
      />

      <div
        className={[
          "container-brand relative z-20",
          "flex flex-1 flex-col",
          "items-center justify-center",
          "pt-(--koshar-header-height)",
        ].join(" ")}
      >
        <div className="flex flex-col items-center gap-6 py-16 text-center">
          <span className="type-label text-neutral">
            {FEATURED_CAMPAIGN.label}
          </span>

          <h1 id="campaign-heading" className="type-display text-canvas">
            {FEATURED_CAMPAIGN.title}
          </h1>

          <p className="type-prose text-neutral">
            {FEATURED_CAMPAIGN.description}
          </p>

          {/* Campaign CTA — Task 3 */}
        </div>
      </div>
    </section>
  );
}

export default CampaignHero;
