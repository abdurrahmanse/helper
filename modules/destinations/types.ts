export interface DestinationCorridor {
  id: string;
  country: string;
  countryBn?: string;
  region: "Europe" | "Middle East" | "Asia-Pacific" | "North America";
  flagCode: string;
  visaProgram: string;
  visaProgramBn?: string;
  avgMonthlySalaryUSD: number;
  processingWeeks: number;
  topRoles: string[];
  languageRequirement: string;
  attestationNote: string;
}

export interface DestinationCardProps {
  item: DestinationCorridor;
  isBn: boolean;
  isHeroWide?: boolean;
}
