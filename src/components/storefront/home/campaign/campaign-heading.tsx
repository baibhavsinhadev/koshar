import { FEATURED_CAMPAIGN } from "@/config/campaign";
import { CAMPAIGN_MOTION } from "@/config/motion";

import EditorialReveal from "@/components/shared/editorial-reveal";

function CampaignHeading() {
  const { delays } = CAMPAIGN_MOTION;

  return (
    <div className="flex w-full flex-col items-center text-center">
      <EditorialReveal delay={delays.label}>
        <span className="type-label text-neutral tracking-wordmark">
          {FEATURED_CAMPAIGN.label}
        </span>
      </EditorialReveal>

      <EditorialReveal delay={delays.headline} className="mt-8 w-full md:mt-10">
        <h1
          id="campaign-heading"
          className={[
            "font-editorial font-normal",
            "text-canvas tracking-editorial",
            "leading-[0.95]",
            "text-[clamp(2.75rem,8vw,8rem)]",
          ].join(" ")}
        >
          <span className="block">{FEATURED_CAMPAIGN.headline.primary}</span>{" "}
          <span className="mt-2 block italic text-[1.15em]">
            {FEATURED_CAMPAIGN.headline.accent}
          </span>
        </h1>
      </EditorialReveal>

      <EditorialReveal
        delay={delays.divider}
        distance={0}
        className="mt-8 md:mt-10"
      >
        <span aria-hidden="true" className="block h-px w-10 bg-foil" />
      </EditorialReveal>

      <EditorialReveal delay={delays.description} className="mt-6">
        <p className="max-w-sm text-body leading-relaxed text-neutral md:text-body-lg">
          {FEATURED_CAMPAIGN.description}
        </p>
      </EditorialReveal>
    </div>
  );
}

export default CampaignHeading;
