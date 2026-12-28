import { API_ENDPOINTS } from "@/config/endpoints";
import { createResource } from "@/lib/api/create-resource";
import { destinationCorridors } from "@/data";
import { destinationListSchema } from "@/modules/destinations/schema";
import type { DestinationCorridor } from "@/modules/destinations/types";

const fetchDestinations = createResource<DestinationCorridor[]>({
  endpoint: API_ENDPOINTS.destinations.list,
  schema: destinationListSchema,
  local: () => destinationCorridors,
});

export const destinationsRepository = {
  getAll: (signal?: AbortSignal): Promise<DestinationCorridor[]> =>
    fetchDestinations(undefined, signal),
};
