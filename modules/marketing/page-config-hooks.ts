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
    queryFn: (signal) => pageConfigRepository.getSiteCopy(locale, signal),
    fallback: getCopy(locale),
  });
}

export function useServicesPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("services"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("services", signal),
    fallback: localPageConfigs.services,
  });
}

export function useProfessionsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("professions"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("professions", signal),
    fallback: localPageConfigs.professions,
  });
}

export function useDestinationsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("destinations"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("destinations", signal),
    fallback: localPageConfigs.destinations,
  });
}

export function useVideosPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("videos"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("videos", signal),
    fallback: localPageConfigs.videos,
  });
}

export function useDocumentsPageConfigQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("documents"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("documents", signal),
    fallback: localPageConfigs.documents,
  });
}

export function useFounderVisualsQuery() {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig("founderVisuals"),
    queryFn: (signal) => pageConfigRepository.getPageConfig("founderVisuals", signal),
    fallback: localPageConfigs.founderVisuals,
  });
}

export function usePageBannerQuery(page: BannerPageKey) {
  return useContentQuery({
    queryKey: queryKeys.marketing.pageConfig(`banner:${page}`),
    queryFn: async (signal) => {
      const banners = await pageConfigRepository.getPageConfig("banners", signal);
      return banners[page];
    },
    fallback: localPageConfigs.banners[page],
  });
}
