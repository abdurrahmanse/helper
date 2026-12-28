import { API_ENDPOINTS } from "@/config/endpoints";
import {
  bookmarkResponseSchema,
  createMutation,
  createResource,
} from "@/lib/api";
import { professionPathways } from "@/data";
import { professionListSchema } from "@/modules/professions/schema";
import type { ProfessionPathway, ProfessionSector } from "@/modules/professions/types";

const fetchProfessions = createResource<ProfessionPathway[]>({
  endpoint: API_ENDPOINTS.professions.list,
  schema: professionListSchema,
  local: (params) => {
    const sector = params?.sector;
    return !sector || sector === "all"
      ? professionPathways
      : professionPathways.filter((p) => p.sector === sector);
  },
});

const toggleProfessionBookmark = createMutation<
  { id: string; saved: boolean },
  { ok: boolean; id: string; saved: boolean }
>({
  method: "POST",
  endpoint: ({ id }) => API_ENDPOINTS.professions.bookmark(id),
  schema: bookmarkResponseSchema,
  local: ({ id, saved }) => ({ ok: true, id, saved }),
});

export const professionsRepository = {
  getAll: (
    sector: "all" | ProfessionSector = "all",
    signal?: AbortSignal
  ): Promise<ProfessionPathway[]> =>
    fetchProfessions(sector === "all" ? undefined : { sector }, signal),

  toggleBookmark: toggleProfessionBookmark,
};
