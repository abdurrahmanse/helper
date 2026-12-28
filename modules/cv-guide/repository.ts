import { API_ENDPOINTS } from "@/config/endpoints";
import { actionAckSchema, createMutation, createResource } from "@/lib/api";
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

const persistCvOrder = createMutation<
  { sectionIds: string[] },
  { ok: boolean; timestamp?: string }
>({
  method: "PATCH",
  endpoint: API_ENDPOINTS.cvGuide.saveOrder,
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

const persistCvRuleToggle = createMutation<
  { id: string; checked: boolean },
  { ok: boolean; timestamp?: string }
>({
  method: "PATCH",
  endpoint: ({ id }) => API_ENDPOINTS.cvGuide.toggleRule(id),
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

const persistCvReset = createMutation<
  void,
  { ok: boolean; timestamp?: string }
>({
  method: "DELETE",
  endpoint: API_ENDPOINTS.cvGuide.resetStudio,
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

export const cvGuideRepository = {
  getConfig: (signal?: AbortSignal): Promise<CvGuideConfig> =>
    fetchCvGuideConfig(undefined, signal),

  saveOrder: persistCvOrder,
  toggleRule: persistCvRuleToggle,
  resetStudio: persistCvReset,
};
