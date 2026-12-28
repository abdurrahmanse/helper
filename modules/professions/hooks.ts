"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { professionPathways } from "@/data";
import type { ProfessionSector } from "@/modules/professions/types";
import { useAppPreferencesStore } from "@/stores";

const loadRepo = () =>
  import("@/modules/professions/repository").then(
    (m) => m.professionsRepository
  );

export function useProfessionsQuery(sector: "all" | ProfessionSector = "all") {
  const fallback =
    sector === "all"
      ? professionPathways
      : professionPathways.filter((p) => p.sector === sector);

  return useContentQuery({
    queryKey: queryKeys.professions.list(sector),
    queryFn: async (signal) => (await loadRepo()).getAll(sector, signal),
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
    mutationFn: async (vars: { id: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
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
