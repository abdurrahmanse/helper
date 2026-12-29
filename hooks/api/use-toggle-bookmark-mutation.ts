"use client";

import { useApiMutation } from "@/hooks/api/use-api-mutation";
import type { BookmarkResponse } from "@/lib/api/mutation-schemas";
import { useAppPreferencesStore } from "@/stores";

/**
 * Shared reusable bookmark mutation factory: handles remote/local sync,
 * store toggle, and localized Bangla/English toast feedback in one place.
 */
export function useToggleBookmarkMutation<TVars>(config: {
  mutationFn: (vars: TVars) => Promise<BookmarkResponse>;
  onToggleStore: (id: string) => void;
  messages: {
    savedBn: string;
    removedBn: string;
    savedEn: string;
    removedEn: string;
  };
}) {
  const locale = useAppPreferencesStore((s) => s.locale);

  return useApiMutation({
    mutationFn: config.mutationFn,
    onSuccess: (data) => {
      config.onToggleStore(data.id);
    },
    successMessage: (data) =>
      locale === "bn"
        ? data.saved
          ? config.messages.savedBn
          : config.messages.removedBn
        : data.saved
          ? config.messages.savedEn
          : config.messages.removedEn,
  });
}
