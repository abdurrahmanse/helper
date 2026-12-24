"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { atsRuleItems, defaultCvSections } from "@/modules/cv-guide/data";
import { cvGuideRepository } from "@/modules/cv-guide/repository";

export function useCvGuideQuery() {
  return useQuery({
    queryKey: queryKeys.cvGuide.config,
    queryFn: () => cvGuideRepository.getConfig(),
    initialData: {
      sections: defaultCvSections,
      rules: atsRuleItems,
    },
  });
}
