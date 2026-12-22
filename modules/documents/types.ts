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
