export interface ServiceItem {
  id: string;
  category: "cv" | "documents" | "credentialing" | "applications";
  title: string;
  titleBn?: string;
  summary: string;
  summaryBn?: string;
  turnaround: string;
  deliverables: string[];
  highlight?: string;
  image: string;
  audience: string;
  steps: string[];
}
