"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { atsRuleItems, defaultCvSections } from "@/data";
import { cvGuideRepository } from "@/modules/cv-guide/repository";
import type { CvSectionBlock } from "@/modules/cv-guide/types";
import { useAppPreferencesStore, useCvStudioStore } from "@/stores";

export function useCvGuideQuery() {
  return useContentQuery({
    queryKey: queryKeys.cvGuide.config,
    queryFn: (signal) => cvGuideRepository.getConfig(signal),
    fallback: {
      sections: defaultCvSections,
      rules: atsRuleItems,
    },
  });
}

export function useSaveCvOrderMutation() {
  const setSections = useCvStudioStore((s) => s.setSections);

  return useApiMutation({
    mutationFn: async (sections: CvSectionBlock[]) => {
      setSections(sections);
      return cvGuideRepository.saveOrder({
        sectionIds: sections.map((s) => s.id),
      });
    },
    silent: true,
  });
}

export function useToggleCvRuleMutation() {
  const toggleRule = useCvStudioStore((s) => s.toggleRule);

  return useApiMutation({
    mutationFn: async (vars: { id: string; checked: boolean }) => {
      toggleRule(vars.id);
      return cvGuideRepository.toggleRule(vars);
    },
    silent: true,
  });
}

export function useResetCvStudioMutation() {
  const resetOrder = useCvStudioStore((s) => s.resetOrder);
  const locale = useAppPreferencesStore((s) => s.locale);

  return useApiMutation({
    mutationFn: async () => {
      resetOrder();
      return cvGuideRepository.resetStudio();
    },
    successMessage: () =>
      locale === "bn"
        ? "স্ট্যান্ডার্ড সিভি অর্ডার রিসেট হয়েছে।"
        : "Restored recommended international CV order.",
  });
}
