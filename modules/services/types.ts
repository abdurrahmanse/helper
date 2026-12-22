export interface ServiceItem {
  id: string;
  category: "cv" | "documents" | "credentialing" | "applications";
  title: string;
  summary: string;
  turnaround: string;
  deliverables: string[];
  highlight?: string;
  image: string;
  audience: string;
  steps: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  badge: string;
  description: string;
  priceBDT: number;
  priceUSD: number;
  popular?: boolean;
  features: string[];
}
