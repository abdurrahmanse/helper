import type { CvSectionBlock } from "@/modules/cv-guide/types";

export type Locale = "bn" | "en";

export interface AppPreferencesState {
  locale: Locale;
  savedServiceIds: string[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleSavedService: (id: string) => void;
}

export interface CvStudioState {
  sections: CvSectionBlock[];
  checkedRuleIds: string[];
  setSections: (sections: CvSectionBlock[]) => void;
  toggleRule: (id: string) => void;
  resetOrder: () => void;
}
