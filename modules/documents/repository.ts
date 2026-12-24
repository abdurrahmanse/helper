import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import {
  documentChecklistData,
  scamRedFlagData,
} from "@/modules/documents/data";
import {
  documentChecklistSchema,
  scamRedFlagListSchema,
  type ScamRedFlagItem,
} from "@/modules/documents/schema";
import type { DocumentChecklistItem } from "@/modules/documents/types";

export const documentsRepository = {
  async getAll(): Promise<DocumentChecklistItem[]> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.documents.list, documentChecklistSchema);
    }
    return documentChecklistSchema.parse(documentChecklistData);
  },

  async getScamChecks(): Promise<ScamRedFlagItem[]> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.documents.scamChecks, scamRedFlagListSchema);
    }
    return scamRedFlagListSchema.parse(scamRedFlagData);
  },
};
