/* eslint-disable jsx-a11y/alt-text */
import { FEATURED_CAMPAIGN } from "@/config/campaign";
import { getImageProps } from "next/image";

function CampaignMedia() {
  const { desktop, mobile } = FEATURED_CAMPAIGN.imagery;

  const { props: desktopProps } = getImageProps({
    src: desktop.src,
    alt: "",
    width: 2400,
    height: 1350,
    sizes: "100vw",
    quality: 75,
  });

  const { props: mobileProps } = getImageProps({
    src: mobile.src,
    alt: "",
    width: 1080,
    height: 1920,
    sizes: "100vw",
    quality: 75,
    loading: "eager",
    fetchPriority: "high",
    className: [
      "absolute inset-0",
      "h-full w-full object-cover",
      "object-(--campaign-position)",
    ].join(" "),
  });

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 bg-signature">
      <picture
        className="absolute inset-0 block"
        style={
          {
            "--campaign-mobile-position": mobile.position,
            "--campaign-desktop-position": desktop.position,
          } as React.CSSProperties
        }
      >
        <source
          media="(min-width: 768px)"
          srcSet={desktopProps.srcSet}
          sizes={desktopProps.sizes}
        />

        <img
          {...mobileProps}
          className={[
            mobileProps.className,
            "[--campaign-position:var(--campaign-mobile-position)]",
            "md:[--campaign-position:var(--campaign-desktop-position)]",
          ].join(" ")}
        />
      </picture>
    </div>
  );
}

export default CampaignMedia;
