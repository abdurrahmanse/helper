export interface DestinationCorridor {
  id: string;
  country: string;
  region: "Europe" | "Middle East" | "Asia-Pacific" | "North America";
  flagCode: string;
  visaProgram: string;
  avgMonthlySalaryUSD: number;
  processingWeeks: number;
  topRoles: string[];
  languageRequirement: string;
  attestationNote: string;
}
