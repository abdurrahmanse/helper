"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Locale = "bn" | "en";

interface AppPreferencesState {
  locale: Locale;
  savedServiceIds: string[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleSavedService: (id: string) => void;
}

export const useAppPreferencesStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      locale: "bn",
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
        savedServiceIds: state.savedServiceIds,
      }),
    }
  )
);
