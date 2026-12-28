import { API_ENDPOINTS } from "@/config/endpoints";
import { createResource } from "@/lib/api/create-resource";
import { atsRuleItems, defaultCvSections } from "@/data";
import {
  cvGuideConfigSchema,
  type CvGuideConfig,
} from "@/modules/cv-guide/schema";

const fetchCvGuideConfig = createResource<CvGuideConfig>({
  endpoint: API_ENDPOINTS.cvGuide.config,
  schema: cvGuideConfigSchema,
  local: () => ({
    sections: defaultCvSections,
    rules: atsRuleItems,
  }),
});

export const cvGuideRepository = {
  getConfig: (signal?: AbortSignal): Promise<CvGuideConfig> =>
    fetchCvGuideConfig(undefined, signal),
};
