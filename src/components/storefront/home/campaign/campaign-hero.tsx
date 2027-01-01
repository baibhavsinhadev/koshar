import { FEATURED_CAMPAIGN } from "@/config/campaign";
import { CAMPAIGN_MOTION } from "@/config/motion";

import CampaignHeading from "./campaign-heading";
import CampaignCTA from "./campaign-cta";
import CampaignMedia from "./campaign-media";

import EditorialReveal from "@/components/shared/editorial-reveal";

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
        <CampaignMedia />
      </div>

      <div
        aria-hidden="true"
        className={[
          "pointer-events-none",
          "absolute inset-0 z-10",
          "bg-linear-to-b",
          "from-black/55 via-black/40 to-black/65",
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
        <div className="flex w-full flex-col items-center gap-8 py-16 md:py-24">
          <CampaignHeading />

          <EditorialReveal delay={CAMPAIGN_MOTION.delays.cta}>
            <CampaignCTA />
          </EditorialReveal>
        </div>
      </div>

      <div className="container-brand relative z-20 pb-6 md:pb-8">
        <span className="type-meta uppercase text-neutral">
          {FEATURED_CAMPAIGN.index}
        </span>
      </div>
    </section>
  );
}

export default CampaignHero;
