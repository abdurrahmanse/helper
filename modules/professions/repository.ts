import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { professionPathways } from "@/modules/professions/data";
import { professionListSchema } from "@/modules/professions/schema";
import type { ProfessionPathway, ProfessionSector } from "@/modules/professions/types";

export const professionsRepository = {
  async getAll(sector: "all" | ProfessionSector = "all"): Promise<ProfessionPathway[]> {
    if (hasRemoteApi) {
      const params = sector === "all" ? undefined : { sector };
      return apiGet(API_ENDPOINTS.professions.list, professionListSchema, { params });
    }
    const items =
      sector === "all"
        ? professionPathways
        : professionPathways.filter((p) => p.sector === sector);
    return professionListSchema.parse(items);
  },
};
