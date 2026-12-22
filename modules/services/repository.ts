import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { serviceItems } from "@/modules/services/data";
import { serviceItemSchema, serviceListSchema } from "@/modules/services/schema";
import type { ServiceItem } from "@/modules/services/types";

export const servicesRepository = {
  async getAll(): Promise<ServiceItem[]> {
    if (hasRemoteApi) {
      return apiGet("/services", serviceListSchema);
    }
    return serviceListSchema.parse(serviceItems);
  },

  async getBySlug(slug: string): Promise<ServiceItem | null> {
    if (hasRemoteApi) {
      return apiGet(`/services/${slug}`, serviceItemSchema);
    }
    const found = serviceItems.find((item) => item.id === slug);
    return found ? serviceItemSchema.parse(found) : null;
  },
};
