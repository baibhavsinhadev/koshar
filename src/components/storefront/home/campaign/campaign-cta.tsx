import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FEATURED_CAMPAIGN } from "@/config/campaign";

function CampaignCTA() {
  return (
    <Button
      asChild
      variant="ghost"
      size="lg"
      className={[
        "group gap-4",
        "border border-canvas",
        "bg-transparent text-canvas",
        "hover:bg-canvas hover:text-ink",
        "focus-on-dark",
        "motion-reduce:transition-none",
      ].join(" ")}
    >
      <Link href={FEATURED_CAMPAIGN.cta.href}>
        <span>{FEATURED_CAMPAIGN.cta.label}</span>

        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className={[
            "size-4",
            "transition-transform duration-200",
            "group-hover:translate-x-0.5",
            "group-hover:-translate-y-0.5",
            "motion-reduce:transform-none",
            "motion-reduce:transition-none",
          ].join(" ")}
        />
      </Link>
    </Button>
  );
}

export default CampaignCTA;
