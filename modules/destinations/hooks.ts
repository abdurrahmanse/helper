"use client";

import { useContentQuery, useToggleBookmarkMutation } from "@/hooks";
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
  const toggleSavedDestination = useAppPreferencesStore(
    (s) => s.toggleSavedDestination
  );

  return useToggleBookmarkMutation({
    mutationFn: async (vars: { id: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
    onToggleStore: toggleSavedDestination,
    messages: {
      savedBn: "দেশটি আপনার পছন্দের তালিকায় সেভ হয়েছে।",
      removedBn: "দেশটি সেভ তালিকা থেকে সরানো হয়েছে।",
      savedEn: "Destination saved to your shortlist.",
      removedEn: "Destination removed from shortlist.",
    },
  });
}
