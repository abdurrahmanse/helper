"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { documentChecklistData, scamRedFlagData } from "@/data";
import { documentsRepository } from "@/modules/documents/repository";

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
