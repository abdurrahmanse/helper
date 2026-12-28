"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { getCopy } from "@/data";
import type { Locale } from "@/stores";
import {
  localPageConfigs,
  pageConfigRepository,
  type BannerPageKey,
  type SiteCopyData,
} from "@/modules/marketing/page-config-repository";

export function useSiteCopyQuery(locale: Locale) {
  return useContentQuery<SiteCopyData>({
    queryKey: queryKeys.marketing.siteCopy(locale),
    queryFn: () => pageConfigRepository.getSiteCopy(locale),
    fallback: getCopy(locale),
  });
}

export function useServicesPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("services"),
    queryFn: () => pageConfigRepository.getPageConfig("services"),
    fallback: localPageConfigs.services,
  });
}

export function useProfessionsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("professions"),
    queryFn: () => pageConfigRepository.getPageConfig("professions"),
    fallback: localPageConfigs.professions,
  });
}

export function useDestinationsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("destinations"),
    queryFn: () => pageConfigRepository.getPageConfig("destinations"),
    fallback: localPageConfigs.destinations,
  });
}

export function useVideosPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("videos"),
    queryFn: () => pageConfigRepository.getPageConfig("videos"),
    fallback: localPageConfigs.videos,
  });
}

export function useDocumentsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("documents"),
    queryFn: () => pageConfigRepository.getPageConfig("documents"),
    fallback: localPageConfigs.documents,
  });
}

export function useFounderVisualsQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("founderVisuals"),
    queryFn: () => pageConfigRepository.getPageConfig("founderVisuals"),
    fallback: localPageConfigs.founderVisuals,
  });
}

export function usePageBannerQuery(page: BannerPageKey) {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig(`banner:${page}`),
    queryFn: async () => {
      const banners = await pageConfigRepository.getPageConfig("banners");
      return banners[page];
    },
    fallback: localPageConfigs.banners[page],
  });
}
