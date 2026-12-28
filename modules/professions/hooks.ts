"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { professionPathways } from "@/data";
import { professionsRepository } from "@/modules/professions/repository";
import type { ProfessionSector } from "@/modules/professions/types";
import { useAppPreferencesStore } from "@/stores";

export function useProfessionsQuery(sector: "all" | ProfessionSector = "all") {
  const fallback =
    sector === "all"
      ? professionPathways
      : professionPathways.filter((p) => p.sector === sector);

  return useContentQuery({
    queryKey: queryKeys.professions.list(sector),
    queryFn: (signal) => professionsRepository.getAll(sector, signal),
    fallback,
    keepPrevious: true,
  });
}

export function useBookmarkProfessionMutation() {
  const locale = useAppPreferencesStore((s) => s.locale);
  const toggleSavedProfession = useAppPreferencesStore(
    (s) => s.toggleSavedProfession
  );

  return useApiMutation({
    mutationFn: (vars: { id: string; saved: boolean }) =>
      professionsRepository.toggleBookmark(vars),
    onSuccess: (data) => {
      toggleSavedProfession(data.id);
    },
    successMessage: (data) =>
      locale === "bn"
        ? data.saved
          ? "পেশাটি আপনার পছন্দের তালিকায় সেভ হয়েছে।"
          : "পেশাটি সেভ তালিকা থেকে সরানো হয়েছে।"
        : data.saved
          ? "Profession saved to your shortlist."
          : "Profession removed from shortlist.",
  });
}
