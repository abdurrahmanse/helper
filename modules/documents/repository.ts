import { API_ENDPOINTS } from "@/config/endpoints";
import { actionAckSchema, createMutation, createResource } from "@/lib/api";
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

const persistDocumentToggle = createMutation<
  { id: string; completed: boolean },
  { ok: boolean; timestamp?: string }
>({
  method: "PATCH",
  endpoint: ({ id }) => API_ENDPOINTS.documents.toggleItem(id),
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

const persistDocumentsReset = createMutation<
  void,
  { ok: boolean; timestamp?: string }
>({
  method: "DELETE",
  endpoint: API_ENDPOINTS.documents.resetProgress,
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

const submitScamAudit = createMutation<
  { flagIds: string[]; riskLevel: "low" | "medium" | "high"; locale: string },
  { ok: boolean; message?: string; timestamp?: string }
>({
  method: "POST",
  endpoint: API_ENDPOINTS.documents.submitScamCheck,
  schema: actionAckSchema,
  local: ({ flagIds, locale }) => ({
    ok: true,
    message:
      locale === "bn"
        ? `${flagIds.length}টি রেড-ফ্ল্যাগসহ স্ক্যাম অডিট সংরক্ষিত হয়েছে।`
        : `Scam audit recorded with ${flagIds.length} red flag(s).`,
    timestamp: new Date().toISOString(),
  }),
});

export const documentsRepository = {
  getAll: (signal?: AbortSignal): Promise<DocumentChecklistItem[]> =>
    fetchDocuments(undefined, signal),

  getScamChecks: (signal?: AbortSignal): Promise<ScamRedFlagItem[]> =>
    fetchScamChecks(undefined, signal),

  toggleItem: persistDocumentToggle,
  resetProgress: persistDocumentsReset,
  submitScamCheck: submitScamAudit,
};
