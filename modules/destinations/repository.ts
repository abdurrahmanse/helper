import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { destinationCorridors } from "@/modules/destinations/data";
import { destinationListSchema } from "@/modules/destinations/schema";
import type { DestinationCorridor } from "@/modules/destinations/types";

export const destinationsRepository = {
  async getAll(): Promise<DestinationCorridor[]> {
    if (hasRemoteApi) {
      return apiGet("/destinations", destinationListSchema);
    }
    return destinationListSchema.parse(destinationCorridors);
  },
};
