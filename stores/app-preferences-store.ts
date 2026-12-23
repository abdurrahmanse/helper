"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FinderRegion, FinderRole } from "@/data/pathways-finder";

export type Locale = "bn" | "en";

interface AppPreferencesState {
  locale: Locale;
  finderRole: FinderRole;
  finderRegion: FinderRegion;
  savedServiceIds: string[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setFinderRole: (role: FinderRole) => void;
  setFinderRegion: (region: FinderRegion) => void;
  toggleSavedService: (id: string) => void;
}

export const useAppPreferencesStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      locale: "bn",
      finderRole: "doctor",
      finderRegion: "uk",
      savedServiceIds: [],
      setLocale: (locale) => {
        if (typeof document !== "undefined") {
          document.documentElement.lang = locale;
        }
        set({ locale });
      },
      toggleLocale: () =>
        set((state) => {
          const next: Locale = state.locale === "bn" ? "en" : "bn";
          if (typeof document !== "undefined") {
            document.documentElement.lang = next;
          }
          return { locale: next };
        }),
      setFinderRole: (finderRole) => set({ finderRole }),
      setFinderRegion: (finderRegion) => set({ finderRegion }),
      toggleSavedService: (id) =>
        set((state) => ({
          savedServiceIds: state.savedServiceIds.includes(id)
            ? state.savedServiceIds.filter((item) => item !== id)
            : [...state.savedServiceIds, id],
        })),
    }),
    {
      name: "helper-preferences-v1",
      partialize: (state) => ({
        locale: state.locale,
        finderRole: state.finderRole,
        finderRegion: state.finderRegion,
        savedServiceIds: state.savedServiceIds,
      }),
    }
  )
);
