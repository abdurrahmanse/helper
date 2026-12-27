"use client";

import type { PageBannerVisualProps } from "@/components/shared/types";
import {
  ServicesBannerVisual,
  ProfessionsBannerVisual,
  DestinationsBannerVisual,
  VideosBannerVisual,
  ContactBannerVisual,
  DefaultBannerVisual,
} from "@/components/shared/banner";

export function PageBannerVisual({
  variant,
  imageSrc,
  imageAlt,
  badge,
}: Omit<PageBannerVisualProps, "isBn">) {
  switch (variant) {
    case "services":
      return <ServicesBannerVisual />;
    case "professions":
      return <ProfessionsBannerVisual />;
    case "destinations":
      return <DestinationsBannerVisual />;
    case "videos":
      return <VideosBannerVisual />;
    case "contact":
      return <ContactBannerVisual />;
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
