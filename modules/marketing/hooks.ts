"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/lib/query-keys";
import { founderProfileData } from "@/data/about-profile";
import {
  freeToolsShowcaseData,
  legalVsBrokerData,
} from "@/data/tools-comparison";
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
  });
}

export function useFreeToolsQuery(locale: Locale) {
  return useQuery<FreeToolsData>({
    queryKey: queryKeys.marketing.freeTools(locale),
    queryFn: () => marketingContentRepository.getFreeTools(locale),
    initialData: freeToolsShowcaseData[locale] as unknown as FreeToolsData,
  });
}

export function useCostComparisonQuery(locale: Locale) {
  return useQuery<CostComparisonData>({
    queryKey: queryKeys.marketing.costComparison(locale),
    queryFn: () => marketingContentRepository.getCostComparison(locale),
    initialData: legalVsBrokerData[locale] as unknown as CostComparisonData,
  });
}
