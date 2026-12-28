"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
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
  return useMutation({
    mutationFn: (payload: ContactInquiryInput) =>
      contactRepository.submit(payload),
    onSuccess: (result) => {
      if (result.ok) {
        toast.success(result.message);
        onSuccessCallback?.();
      } else {
        toast.error(result.message);
      }
    },
    onError: (err) => {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry right now. Please try WhatsApp."
      );
    },
  });
}

export function useFounderProfileQuery(locale: Locale) {
  return useQuery<FounderProfileData>({
    queryKey: queryKeys.profile.founder(locale),
    queryFn: () => marketingContentRepository.getFounderProfile(locale),
    initialData: founderProfileData[locale] as unknown as FounderProfileData,
    initialDataUpdatedAt: 0,
  });
}

export function useFreeToolsQuery(locale: Locale) {
  return useQuery<FreeToolsData>({
    queryKey: queryKeys.marketing.freeTools(locale),
    queryFn: () => marketingContentRepository.getFreeTools(locale),
    initialData: freeToolsShowcaseData[locale] as unknown as FreeToolsData,
    initialDataUpdatedAt: 0,
  });
}

export function useCostComparisonQuery(locale: Locale) {
  return useQuery<CostComparisonData>({
    queryKey: queryKeys.marketing.costComparison(locale),
    queryFn: () => marketingContentRepository.getCostComparison(locale),
    initialData: legalVsBrokerData[locale] as unknown as CostComparisonData,
    initialDataUpdatedAt: 0,
  });
}

export function useSupportConfigQuery() {
  return useQuery<SupportConfigData>({
    queryKey: queryKeys.marketing.support,
    queryFn: () => marketingContentRepository.getSupportConfig(),
    initialData: whatsappSupportData as unknown as SupportConfigData,
    initialDataUpdatedAt: 0,
  });
}

export function useLegalContentQuery(locale: Locale) {
  return useQuery<LegalContentData>({
    queryKey: queryKeys.marketing.legal(locale),
    queryFn: () => marketingContentRepository.getLegalContent(locale),
    initialData: legalPageContent[locale] as unknown as LegalContentData,
    initialDataUpdatedAt: 0,
  });
}

export function useMarqueeDataQuery() {
  return useQuery<MarqueeData>({
    queryKey: queryKeys.marketing.marquee,
    queryFn: () => marketingContentRepository.getMarqueeData(),
    initialData: {
      tickets: [...marqueeRouteTickets],
      skills: [...marqueeSkillTracks],
    } as unknown as MarqueeData,
    initialDataUpdatedAt: 0,
  });
}

export function useSavingsRegionsQuery() {
  return useQuery<SavingsRegionsData>({
    queryKey: queryKeys.marketing.savingsCalculator,
    queryFn: () => marketingContentRepository.getSavingsRegions(),
    initialData: [...savingsCalculatorRegions] as unknown as SavingsRegionsData,
    initialDataUpdatedAt: 0,
  });
}

export function useJourneyPagesQuery() {
  return useQuery<JourneyPagesData>({
    queryKey: queryKeys.marketing.journey,
    queryFn: () => marketingContentRepository.getJourneyPages(),
    initialData: siteJourneyPages as unknown as JourneyPagesData,
    initialDataUpdatedAt: 0,
  });
}

export function useToolsUiCopyQuery(locale: Locale) {
  return useQuery<ToolsUiCopyData>({
    queryKey: queryKeys.marketing.toolsCopy(locale),
    queryFn: () => marketingContentRepository.getToolsUiCopy(locale),
    initialData: {
      savingsCalculator: toolsUiCopy.savingsCalculator[locale],
      documentTracker: toolsUiCopy.documentTracker[locale],
      scamChecker: toolsUiCopy.scamChecker[locale],
    } as ToolsUiCopyData,
    initialDataUpdatedAt: 0,
  });
}
