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

export type ServiceCategoryFilter = "all" | ServiceItem["category"];

export interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  featured?: boolean;
  className?: string;
}

export interface ServicePillarsStripProps {
  activeCategory: ServiceCategoryFilter;
  onSelect: (category: ServiceCategoryFilter) => void;
  isBn: boolean;
}
