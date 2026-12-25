"use client";

import type { PageBannerVisualProps } from "@/components/shared/types";
import { ServicesBannerVisual } from "@/components/shared/banner/services-banner-visual";
import { ProfessionsBannerVisual } from "@/components/shared/banner/professions-banner-visual";
import { DestinationsBannerVisual } from "@/components/shared/banner/destinations-banner-visual";
import { VideosBannerVisual } from "@/components/shared/banner/videos-banner-visual";
import { ContactBannerVisual } from "@/components/shared/banner/contact-banner-visual";
import { DefaultBannerVisual } from "@/components/shared/banner/default-banner-visual";

export function PageBannerVisual({
  variant,
  isBn,
  imageSrc,
  imageAlt,
  badge,
}: PageBannerVisualProps) {
  switch (variant) {
    case "services":
      return <ServicesBannerVisual isBn={isBn} />;
    case "professions":
      return <ProfessionsBannerVisual isBn={isBn} />;
    case "destinations":
      return <DestinationsBannerVisual isBn={isBn} />;
    case "videos":
      return <VideosBannerVisual isBn={isBn} />;
    case "contact":
      return <ContactBannerVisual isBn={isBn} />;
    default:
      return imageSrc ? (
        <DefaultBannerVisual
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          badge={badge}
        />
      ) : null;
  }
}
