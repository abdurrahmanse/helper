export type ProfessionSector =
  | "healthcare"
  | "engineering"
  | "technology"
  | "hospitality"
  | "trades";

export interface ProfessionPathway {
  id: string;
  title: string;
  titleBn?: string;
  sector: ProfessionSector;
  demandLevel: "Very High" | "High" | "Growing";
  topDestinations: string[];
  keyExamsOrLicenses: string[];
  avgMonthlySalaryUSD: number;
  typicalTimelineMonths: number;
  summary: string;
  summaryBn?: string;
}

export interface ProfessionCardProps {
  item: ProfessionPathway;
  featured?: boolean;
}
