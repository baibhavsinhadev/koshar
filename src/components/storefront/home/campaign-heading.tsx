import { FEATURED_CAMPAIGN } from "@/config/campaign";

function CampaignHeading() {
  return (
    <div className="flex w-full flex-col items-center text-center">
      <span
        className={["type-label text-neutral", "tracking-wordmark"].join(" ")}
      >
        {FEATURED_CAMPAIGN.label}
      </span>

      <h1
        id="campaign-heading"
        className={[
          "mt-8 font-editorial font-normal",
          "text-canvas tracking-editorial",
          "leading-[0.95]",
          "text-[clamp(2.75rem,8vw,8rem)]",
          "md:mt-10",
        ].join(" ")}
      >
        <span className="block">{FEATURED_CAMPAIGN.headline.primary}</span>{" "}
        <span className={["mt-2 block italic", "text-[1.15em]"].join(" ")}>
          {FEATURED_CAMPAIGN.headline.accent}
        </span>
      </h1>

      <span aria-hidden="true" className="mt-8 h-px w-10 bg-foil md:mt-10" />

      <p
        className={[
          "mt-6 max-w-sm",
          "text-body text-neutral",
          "leading-relaxed md:text-body-lg",
        ].join(" ")}
      >
        {FEATURED_CAMPAIGN.description}
      </p>
    </div>
  );
}

export default CampaignHeading;
