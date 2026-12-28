import { API_ENDPOINTS } from "@/config/endpoints";
import { createResource } from "@/lib/api/create-resource";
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

export const professionsRepository = {
  getAll: (
    sector: "all" | ProfessionSector = "all",
    signal?: AbortSignal
  ): Promise<ProfessionPathway[]> =>
    fetchProfessions(sector === "all" ? undefined : { sector }, signal),
};
