"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { destinationCorridors } from "@/data";
import { destinationsRepository } from "@/modules/destinations/repository";
import { useAppPreferencesStore } from "@/stores";

export function useDestinationsQuery() {
  return useContentQuery({
    queryKey: queryKeys.destinations.all,
    queryFn: (signal) => destinationsRepository.getAll(signal),
    fallback: destinationCorridors,
  });
}

export function useBookmarkDestinationMutation() {
  const locale = useAppPreferencesStore((s) => s.locale);
  const toggleSavedDestination = useAppPreferencesStore(
    (s) => s.toggleSavedDestination
  );

  return useApiMutation({
    mutationFn: (vars: { id: string; saved: boolean }) =>
      destinationsRepository.toggleBookmark(vars),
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
