"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { destinationCorridors } from "@/data";
import { useAppPreferencesStore } from "@/stores";

const loadRepo = () =>
  import("@/modules/destinations/repository").then(
    (m) => m.destinationsRepository
  );

export function useDestinationsQuery() {
  return useContentQuery({
    queryKey: queryKeys.destinations.all,
    queryFn: async (signal) => (await loadRepo()).getAll(signal),
    fallback: destinationCorridors,
  });
}

export function useBookmarkDestinationMutation() {
  const locale = useAppPreferencesStore((s) => s.locale);
  const toggleSavedDestination = useAppPreferencesStore(
    (s) => s.toggleSavedDestination
  );

  return useApiMutation({
    mutationFn: async (vars: { id: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
    onSuccess: (data) => {
      toggleSavedDestination(data.id);
    },
    successMessage: (data) =>
      locale === "bn"
        ? data.saved
          ? "দেশটি আপনার পছন্দের তালিকায় সেভ হয়েছে।"
          : "দেশটি সেভ তালিকা থেকে সরানো হয়েছে।"
        : data.saved
          ? "Destination saved to your shortlist."
          : "Destination removed from shortlist.",
  });
}
