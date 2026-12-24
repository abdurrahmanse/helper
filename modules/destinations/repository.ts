import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { destinationCorridors } from "@/modules/destinations/data";
import { destinationListSchema } from "@/modules/destinations/schema";
import type { DestinationCorridor } from "@/modules/destinations/types";

export const destinationsRepository = {
  async getAll(): Promise<DestinationCorridor[]> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.destinations.list, destinationListSchema);
    }
    return destinationListSchema.parse(destinationCorridors);
  },
};
