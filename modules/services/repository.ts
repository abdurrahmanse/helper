import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import {
  actionAckSchema,
  bookmarkResponseSchema,
  createMutation,
  createResource,
} from "@/lib/api";
import { serviceItems } from "@/data";
import { serviceItemSchema, serviceListSchema } from "@/modules/services/schema";
import type { ServiceItem } from "@/modules/services/types";

const fetchAllServices = createResource<ServiceItem[]>({
  endpoint: API_ENDPOINTS.services.list,
  schema: serviceListSchema,
  local: () => serviceItems,
});

const toggleServiceBookmark = createMutation<
  { slug: string; saved: boolean },
  { ok: boolean; id: string; saved: boolean }
>({
  method: "POST",
  endpoint: ({ slug }) => API_ENDPOINTS.services.bookmark(slug),
  schema: bookmarkResponseSchema,
  local: ({ slug, saved }) => ({ ok: true, id: slug, saved }),
});

const submitGuidanceRequest = createMutation<
  { slug: string; locale: string },
  { ok: boolean; message?: string; timestamp?: string }
>({
  method: "POST",
  endpoint: ({ slug }) => API_ENDPOINTS.services.requestGuidance(slug),
  schema: actionAckSchema,
  local: ({ locale }) => ({
    ok: true,
    message:
      locale === "bn"
        ? "সার্ভিস গাইডেন্স রিকোয়েস্ট সংরক্ষিত হয়েছে।"
        : "Service guidance request recorded.",
    timestamp: new Date().toISOString(),
  }),
});

export const servicesRepository = {
  getAll: (signal?: AbortSignal): Promise<ServiceItem[]> =>
    fetchAllServices(undefined, signal),

  async getBySlug(
    slug: string,
    signal?: AbortSignal
  ): Promise<ServiceItem | null> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.services.detail(slug), serviceItemSchema, {
        signal,
      });
    }
    const found = serviceItems.find((item) => item.id === slug);
    return found ? serviceItemSchema.parse(found) : null;
  },

  toggleBookmark: toggleServiceBookmark,
  requestGuidance: submitGuidanceRequest,
};
