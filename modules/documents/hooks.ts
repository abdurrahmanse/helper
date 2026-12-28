"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { documentChecklistData, scamRedFlagData } from "@/data";
import { documentsRepository } from "@/modules/documents/repository";
import { useDocumentChecklistStore } from "@/modules/documents/store";
import { useAppPreferencesStore } from "@/stores";

export function useDocumentsQuery() {
  return useContentQuery({
    queryKey: queryKeys.documents.all,
    queryFn: (signal) => documentsRepository.getAll(signal),
    fallback: documentChecklistData,
  });
}

export function useScamChecksQuery() {
  return useContentQuery({
    queryKey: queryKeys.documents.scamChecks,
    queryFn: (signal) => documentsRepository.getScamChecks(signal),
    fallback: [...scamRedFlagData],
  });
}

export function useToggleDocumentMutation() {
  const toggleItem = useDocumentChecklistStore((s) => s.toggleItem);

  return useApiMutation({
    mutationFn: async (vars: { id: string; completed: boolean }) => {
      toggleItem(vars.id);
      return documentsRepository.toggleItem(vars);
    },
    silent: true,
  });
}

export function useResetDocumentsMutation() {
  const resetAll = useDocumentChecklistStore((s) => s.resetAll);
  const locale = useAppPreferencesStore((s) => s.locale);

  return useApiMutation({
    mutationFn: async () => {
      resetAll();
      return documentsRepository.resetProgress();
    },
    successMessage: () =>
      locale === "bn"
        ? "ডকুমেন্ট চেকলিস্ট রিসেট করা হয়েছে।"
        : "Document checklist has been reset.",
  });
}

export function useSubmitScamCheckMutation() {
  return useApiMutation({
    mutationFn: (vars: {
      flagIds: string[];
      riskLevel: "low" | "medium" | "high";
      locale: string;
    }) => documentsRepository.submitScamCheck(vars),
    resolveOutcome: (res) => ({ ok: res.ok, message: res.message }),
  });
}
