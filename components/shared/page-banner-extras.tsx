"use client";

import type { PageBannerVariant } from "@/components/shared/types";
import {
  ServicesBannerExtras,
  ProfessionsBannerExtras,
  DestinationsBannerExtras,
  VideosBannerExtras,
  ContactBannerExtras,
  DefaultBannerExtras,
} from "@/components/shared/banner";

export function PageBannerExtras({
  variant,
}: {
  variant: PageBannerVariant;
}) {
  switch (variant) {
    case "services":
      return <ServicesBannerExtras />;
    case "professions":
      return <ProfessionsBannerExtras />;
    case "destinations":
      return <DestinationsBannerExtras />;
    case "videos":
      return <VideosBannerExtras />;
    case "contact":
      return <ContactBannerExtras />;
    default:
      return <DefaultBannerExtras />;
  }
}
