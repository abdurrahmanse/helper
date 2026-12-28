"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { getCopy } from "@/data";
import type { Locale } from "@/stores";
import {
  localPageConfigs,
  pageConfigRepository,
  type SiteCopyData,
} from "@/modules/marketing/page-config-repository";

export function useSiteCopyQuery(locale: Locale) {
  return useQuery<SiteCopyData>({
    queryKey: queryKeys.marketing.siteCopy(locale),
    queryFn: () => pageConfigRepository.getSiteCopy(locale),
    initialData: getCopy(locale),
    initialDataUpdatedAt: 0,
  });
}

export function useServicesPageConfigQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("services"),
    queryFn: () => pageConfigRepository.getPageConfig("services"),
    initialData: localPageConfigs.services,
    initialDataUpdatedAt: 0,
  });
}

export function useProfessionsPageConfigQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("professions"),
    queryFn: () => pageConfigRepository.getPageConfig("professions"),
    initialData: localPageConfigs.professions,
    initialDataUpdatedAt: 0,
  });
}

export function useDestinationsPageConfigQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("destinations"),
    queryFn: () => pageConfigRepository.getPageConfig("destinations"),
    initialData: localPageConfigs.destinations,
    initialDataUpdatedAt: 0,
  });
}

export function useVideosPageConfigQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("videos"),
    queryFn: () => pageConfigRepository.getPageConfig("videos"),
    initialData: localPageConfigs.videos,
    initialDataUpdatedAt: 0,
  });
}

export function useDocumentsPageConfigQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("documents"),
    queryFn: () => pageConfigRepository.getPageConfig("documents"),
    initialData: localPageConfigs.documents,
    initialDataUpdatedAt: 0,
  });
}

export function useFounderVisualsQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig("founderVisuals"),
    queryFn: () => pageConfigRepository.getPageConfig("founderVisuals"),
    initialData: localPageConfigs.founderVisuals,
    initialDataUpdatedAt: 0,
  });
}

export function usePageBannerQuery(
  page: import("@/modules/marketing/page-config-repository").BannerPageKey
) {
  return useQuery({
    queryKey: queryKeys.marketing.pageConfig(`banner:${page}`),
    queryFn: async () => {
      const banners = await pageConfigRepository.getPageConfig("banners");
      return banners[page];
    },
    initialData: localPageConfigs.banners[page],
    initialDataUpdatedAt: 0,
  });
}
