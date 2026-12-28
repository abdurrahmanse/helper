"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { atsRuleItems, defaultCvSections } from "@/data";
import { cvGuideRepository } from "@/modules/cv-guide/repository";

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
