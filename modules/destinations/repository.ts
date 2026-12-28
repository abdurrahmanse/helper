import { API_ENDPOINTS } from "@/config/endpoints";
import {
  bookmarkResponseSchema,
  createMutation,
  createResource,
} from "@/lib/api";
import { destinationCorridors } from "@/data";
import { destinationListSchema } from "@/modules/destinations/schema";
import type { DestinationCorridor } from "@/modules/destinations/types";

const fetchDestinations = createResource<DestinationCorridor[]>({
  endpoint: API_ENDPOINTS.destinations.list,
  schema: destinationListSchema,
  local: () => destinationCorridors,
});

const toggleDestinationBookmark = createMutation<
  { id: string; saved: boolean },
  { ok: boolean; id: string; saved: boolean }
>({
  method: "POST",
  endpoint: ({ id }) => API_ENDPOINTS.destinations.bookmark(id),
  schema: bookmarkResponseSchema,
  local: ({ id, saved }) => ({ ok: true, id, saved }),
});

export const destinationsRepository = {
  getAll: (signal?: AbortSignal): Promise<DestinationCorridor[]> =>
    fetchDestinations(undefined, signal),

  toggleBookmark: toggleDestinationBookmark,
};
