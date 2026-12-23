"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultCvSections } from "@/data/cv-guide";
import type { CvSectionBlock } from "@/modules/cv-guide/types";

interface CvStudioState {
  sections: CvSectionBlock[];
  checkedRuleIds: string[];
  setSections: (sections: CvSectionBlock[]) => void;
  toggleRule: (id: string) => void;
  resetOrder: () => void;
}

export const useCvStudioStore = create<CvStudioState>()(
  persist(
    (set) => ({
      sections: defaultCvSections,
      checkedRuleIds: ["single-col", "no-personal"],
      setSections: (sections) => set({ sections }),
      toggleRule: (id) =>
        set((state) => ({
          checkedRuleIds: state.checkedRuleIds.includes(id)
            ? state.checkedRuleIds.filter((item) => item !== id)
            : [...state.checkedRuleIds, id],
        })),
      resetOrder: () => set({ sections: defaultCvSections }),
    }),
    {
      name: "helper-cv-studio-v1",
    }
  )
);
