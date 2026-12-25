"use client";

import type { PageBannerVariant } from "@/components/shared/types";
import { ServicesBannerExtras } from "@/components/shared/banner/services-banner-extras";
import { ProfessionsBannerExtras } from "@/components/shared/banner/professions-banner-extras";
import { DestinationsBannerExtras } from "@/components/shared/banner/destinations-banner-extras";
import { VideosBannerExtras } from "@/components/shared/banner/videos-banner-extras";
import { ContactBannerExtras } from "@/components/shared/banner/contact-banner-extras";
import { DefaultBannerExtras } from "@/components/shared/banner/default-banner-extras";

export function PageBannerExtras({
  variant,
  isBn,
}: {
  variant: PageBannerVariant;
  isBn: boolean;
}) {
  switch (variant) {
    case "services":
      return <ServicesBannerExtras isBn={isBn} />;
    case "professions":
      return <ProfessionsBannerExtras isBn={isBn} />;
    case "destinations":
      return <DestinationsBannerExtras isBn={isBn} />;
    case "videos":
      return <VideosBannerExtras isBn={isBn} />;
    case "contact":
      return <ContactBannerExtras isBn={isBn} />;
    default:
      return <DefaultBannerExtras isBn={isBn} />;
  }
}
