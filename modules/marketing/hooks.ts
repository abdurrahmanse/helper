"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import {
  founderProfileData,
  freeToolsShowcaseData,
  legalPageContent,
  legalVsBrokerData,
  marqueeRouteTickets,
  marqueeSkillTracks,
  savingsCalculatorRegions,
  siteJourneyPages,
  toolsUiCopy,
  whatsappSupportData,
} from "@/data";
import type { Locale } from "@/stores";
import {
  contactRepository,
  marketingContentRepository,
} from "@/modules/marketing/repository";
import type {
  ContactInquiryInput,
  CostComparisonData,
  FounderProfileData,
  FreeToolsData,
  JourneyPagesData,
  LegalContentData,
  MarqueeData,
  SavingsRegionsData,
  SupportConfigData,
  ToolsUiCopyData,
} from "@/modules/marketing/schema";

export function useContactMutation(onSuccessCallback?: () => void) {
  return useApiMutation({
    mutationFn: (payload: ContactInquiryInput) =>
      contactRepository.submit(payload),
    resolveOutcome: (result) => ({
      ok: result.ok,
      message: result.message,
    }),
    onSuccess: () => {
      onSuccessCallback?.();
    },
  });
}

export function useFounderProfileQuery(locale: Locale) {
  return useContentQuery<FounderProfileData>({
    queryKey: queryKeys.profile.founder(locale),
    queryFn: (signal) => marketingContentRepository.getFounderProfile(locale, signal),
    fallback: founderProfileData[locale] as unknown as FounderProfileData,
  });
}

export function useFreeToolsQuery(locale: Locale) {
  return useContentQuery<FreeToolsData>({
    queryKey: queryKeys.marketing.freeTools(locale),
    queryFn: (signal) => marketingContentRepository.getFreeTools(locale, signal),
    fallback: freeToolsShowcaseData[locale] as unknown as FreeToolsData,
  });
}

export function useCostComparisonQuery(locale: Locale) {
  return useContentQuery<CostComparisonData>({
    queryKey: queryKeys.marketing.costComparison(locale),
    queryFn: (signal) => marketingContentRepository.getCostComparison(locale, signal),
    fallback: legalVsBrokerData[locale] as unknown as CostComparisonData,
  });
}

export function useSupportConfigQuery() {
  return useContentQuery<SupportConfigData>({
    queryKey: queryKeys.marketing.support,
    queryFn: (signal) => marketingContentRepository.getSupportConfig(signal),
    fallback: whatsappSupportData as unknown as SupportConfigData,
  });
}

export function useLegalContentQuery(locale: Locale) {
  return useContentQuery<LegalContentData>({
    queryKey: queryKeys.marketing.legal(locale),
    queryFn: (signal) => marketingContentRepository.getLegalContent(locale, signal),
    fallback: legalPageContent[locale] as unknown as LegalContentData,
  });
}

export function useMarqueeDataQuery() {
  return useContentQuery<MarqueeData>({
    queryKey: queryKeys.marketing.marquee,
    queryFn: (signal) => marketingContentRepository.getMarqueeData(signal),
    fallback: {
      tickets: [...marqueeRouteTickets],
      skills: [...marqueeSkillTracks],
    } as unknown as MarqueeData,
  });
}

export function useSavingsRegionsQuery() {
  return useContentQuery<SavingsRegionsData>({
    queryKey: queryKeys.marketing.savingsCalculator,
    queryFn: (signal) => marketingContentRepository.getSavingsRegions(signal),
    fallback: [...savingsCalculatorRegions] as unknown as SavingsRegionsData,
  });
}

export function useJourneyPagesQuery() {
  return useContentQuery<JourneyPagesData>({
    queryKey: queryKeys.marketing.journey,
    queryFn: (signal) => marketingContentRepository.getJourneyPages(signal),
    fallback: siteJourneyPages as unknown as JourneyPagesData,
  });
}

export function useToolsUiCopyQuery(locale: Locale) {
  return useContentQuery<ToolsUiCopyData>({
    queryKey: queryKeys.marketing.toolsCopy(locale),
    queryFn: (signal) => marketingContentRepository.getToolsUiCopy(locale, signal),
    fallback: {
      savingsCalculator: toolsUiCopy.savingsCalculator[locale],
      documentTracker: toolsUiCopy.documentTracker[locale],
      scamChecker: toolsUiCopy.scamChecker[locale],
    } as ToolsUiCopyData,
  });
}

export function useSyncLocaleMutation() {
  return useApiMutation({
    mutationFn: (locale: Locale) =>
      marketingContentRepository.saveLocale({ locale }),
    silent: true,
  });
}

export function useSaveSavingsEstimateMutation() {
  return useApiMutation({
    mutationFn: (vars: {
      regionId: string;
      brokerCostBdt: number;
      legalCostBdt: number;
      savedBdt: number;
      locale: Locale;
    }) => marketingContentRepository.saveSavingsEstimate(vars),
    resolveOutcome: (res) => ({ ok: res.ok, message: res.message }),
  });
}

export function useTrackSupportEventMutation() {
  return useApiMutation({
    mutationFn: (vars: {
      channel: "whatsapp" | "phone" | "contact";
      topicId?: string;
    }) => marketingContentRepository.trackSupportEvent(vars),
    silent: true,
  });
}
