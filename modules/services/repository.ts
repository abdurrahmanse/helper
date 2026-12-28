import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { createResource } from "@/lib/api/create-resource";
import { serviceItems } from "@/data";
import { serviceItemSchema, serviceListSchema } from "@/modules/services/schema";
import type { ServiceItem } from "@/modules/services/types";

const fetchAllServices = createResource<ServiceItem[]>({
  endpoint: API_ENDPOINTS.services.list,
  schema: serviceListSchema,
  local: () => serviceItems,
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
};
