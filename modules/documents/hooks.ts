"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import {
  documentChecklistData,
  scamRedFlagData,
} from "@/modules/documents/data";
import { documentsRepository } from "@/modules/documents/repository";

export function useDocumentsQuery() {
  return useQuery({
    queryKey: queryKeys.documents.all,
    queryFn: () => documentsRepository.getAll(),
    initialData: documentChecklistData,
  });
}

export function useScamChecksQuery() {
  return useQuery({
    queryKey: queryKeys.documents.scamChecks,
    queryFn: () => documentsRepository.getScamChecks(),
    initialData: [...scamRedFlagData],
  });
}
