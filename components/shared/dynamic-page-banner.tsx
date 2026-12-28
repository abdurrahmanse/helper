"use client";

import { PageBanner } from "@/components/shared/page-banner";
import { usePageBannerQuery } from "@/modules/marketing/page-config-hooks";
import type { BannerPageKey } from "@/modules/marketing/page-config-repository";

export function DynamicPageBanner({ page }: { page: BannerPageKey }) {
  const { data: banner } = usePageBannerQuery(page);

  return (
    <PageBanner
      variant={banner.variant}
      eyebrow={banner.eyebrow}
      eyebrowBn={banner.eyebrowBn}
      title={banner.title}
      titleBn={banner.titleBn}
      description={banner.description}
      descriptionBn={banner.descriptionBn}
      imageSrc={banner.imageSrc}
      imageAlt={banner.imageAlt}
      imageBadge={banner.imageBadge}
      imageBadgeBn={banner.imageBadgeBn}
    />
  );
}
