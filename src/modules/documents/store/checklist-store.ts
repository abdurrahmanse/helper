"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DocumentChecklistState {
  completedIds: string[];
  toggleItem: (id: string) => void;
  resetAll: () => void;
}

export const useDocumentChecklistStore = create<DocumentChecklistState>()(
  persist(
    (set) => ({
      completedIds: ["epassport", "nid-birth"],
      toggleItem: (id) =>
        set((state) => ({
          completedIds: state.completedIds.includes(id)
            ? state.completedIds.filter((item) => item !== id)
            : [...state.completedIds, id],
        })),
      resetAll: () => set({ completedIds: [] }),
    }),
    {
      name: "probashpath-document-checklist-v1",
    }
  )
);
