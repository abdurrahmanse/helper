import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { atsRuleItems, defaultCvSections } from "@/modules/cv-guide/data";
import {
  cvGuideConfigSchema,
  type CvGuideConfig,
} from "@/modules/cv-guide/schema";

export const cvGuideRepository = {
  async getConfig(): Promise<CvGuideConfig> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.cvGuide.config, cvGuideConfigSchema);
    }
    return cvGuideConfigSchema.parse({
      sections: defaultCvSections,
      rules: atsRuleItems,
    });
  },
};
