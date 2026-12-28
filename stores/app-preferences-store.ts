"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { syncLocalePersistence } from "@/i18n/translator";
import type { AppPreferencesState, Locale } from "@/stores/types";

export type { Locale };

function toggleId(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export const useAppPreferencesStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      locale: "bn",
      savedServiceIds: [],
      savedProfessionIds: [],
      savedDestinationIds: [],
      savedVideoIds: [],
      setLocale: (locale) => {
        syncLocalePersistence(locale);
        set({ locale });
      },
      toggleLocale: () =>
        set((state) => {
          const next: Locale = state.locale === "bn" ? "en" : "bn";
          syncLocalePersistence(next);
          return { locale: next };
        }),
      toggleSavedService: (id) =>
        set((state) => ({
          savedServiceIds: toggleId(state.savedServiceIds, id),
        })),
      toggleSavedProfession: (id) =>
        set((state) => ({
          savedProfessionIds: toggleId(state.savedProfessionIds, id),
        })),
      toggleSavedDestination: (id) =>
        set((state) => ({
          savedDestinationIds: toggleId(state.savedDestinationIds, id),
        })),
      toggleSavedVideo: (id) =>
        set((state) => ({
          savedVideoIds: toggleId(state.savedVideoIds, id),
        })),
    }),
    {
      name: "helper-preferences-v1",
      partialize: (state) => ({
        locale: state.locale,
        savedServiceIds: state.savedServiceIds,
        savedProfessionIds: state.savedProfessionIds,
        savedDestinationIds: state.savedDestinationIds,
        savedVideoIds: state.savedVideoIds,
      }),
    }
  )
);
