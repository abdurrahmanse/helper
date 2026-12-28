import { API_ENDPOINTS } from "@/config/endpoints";
import { createResource } from "@/lib/api/create-resource";
import { documentChecklistData, scamRedFlagData } from "@/data";
import {
  documentChecklistSchema,
  scamRedFlagListSchema,
  type ScamRedFlagItem,
} from "@/modules/documents/schema";
import type { DocumentChecklistItem } from "@/modules/documents/types";

const fetchDocuments = createResource<DocumentChecklistItem[]>({
  endpoint: API_ENDPOINTS.documents.list,
  schema: documentChecklistSchema,
  local: () => documentChecklistData,
});

const fetchScamChecks = createResource<ScamRedFlagItem[]>({
  endpoint: API_ENDPOINTS.documents.scamChecks,
  schema: scamRedFlagListSchema,
  local: () => scamRedFlagData,
});

export const documentsRepository = {
  getAll: (signal?: AbortSignal): Promise<DocumentChecklistItem[]> =>
    fetchDocuments(undefined, signal),

  getScamChecks: (signal?: AbortSignal): Promise<ScamRedFlagItem[]> =>
    fetchScamChecks(undefined, signal),
};
