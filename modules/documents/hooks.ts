"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { documentChecklistData, scamRedFlagData } from "@/data";
import { documentsRepository } from "@/modules/documents/repository";

export function useDocumentsQuery() {
  return useContentQuery({
    queryKey: queryKeys.documents.all,
    queryFn: () => documentsRepository.getAll(),
    fallback: documentChecklistData,
  });
}

export function useScamChecksQuery() {
  return useContentQuery({
    queryKey: queryKeys.documents.scamChecks,
    queryFn: () => documentsRepository.getScamChecks(),
    fallback: [...scamRedFlagData],
  });
}
