export type DocumentCategory =
  | "identity"
  | "education"
  | "licensing"
  | "attestation";

export interface DocumentChecklistItem {
  id: string;
  title: string;
  category: DocumentCategory;
  requiredFor: string;
  tip: string;
}

export interface DocumentChecklistRowProps {
  item: DocumentChecklistItem;
  checked: boolean;
  isBn: boolean;
  onToggle: (id: string) => void;
}

export interface DocumentChecklistState {
  completedIds: string[];
  toggleItem: (id: string) => void;
  resetAll: () => void;
}
