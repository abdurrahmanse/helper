import type { DocumentChecklistItem } from "@/modules/documents/types";

export const documentChecklistData: DocumentChecklistItem[] = [
  {
    id: "epassport",
    title: "Valid Bangladeshi e-Passport (18+ months validity)",
    category: "identity",
    requiredFor: "All Destinations",
    tip: "Apply directly via epassport.gov.bd at official government fee; ensure exact name match with NID.",
  },
  {
    id: "nid-birth",
    title: "Smart NID & English Digital Birth Certificate",
    category: "identity",
    requiredFor: "All Destinations",
    tip: "Required for e-Passport, Police Clearance, and legal embassy verification.",
  },
  {
    id: "pcc",
    title: "Bangladesh Police Clearance Certificate (PCC)",
    category: "identity",
    requiredFor: "All Destinations",
    tip: "Apply yourself online via pcc.police.gov.bd — no middlemen needed.",
  },
  {
    id: "bmet-smartcard",
    title: "BMET Registration & Legal Emigration Clearance (Ami Probashi)",
    category: "identity",
    requiredFor: "Legal Bangladeshi Manpower",
    tip: "Ensures 100% legal overseas employment protection and official bank-channel remittance benefits.",
  },
  {
    id: "degree-transcripts",
    title: "Academic Degrees, Vocational Certs (BTEB/NSDA) & Transcripts",
    category: "education",
    requiredFor: "All Skilled Professions",
    tip: "Keep original certificates and crisp 300 DPI color scans ready for direct applications.",
  },
  {
    id: "experience-letters",
    title: "Verified Employer Experience & Skill Letters",
    category: "education",
    requiredFor: "Skilled & Healthcare Roles",
    tip: "Official letterhead with HR contact, exact employment dates, and role responsibilities.",
  },
  {
    id: "bmdc-bnmc",
    title: "BMDC / BNMC / IEB Registration & Good Standing Certificate",
    category: "licensing",
    requiredFor: "Doctors, Nurses & Engineers",
    tip: "Time Good Standing requests close to submission since they usually stay valid for 3 months.",
  },
  {
    id: "language-score",
    title: "Language Benchmark (OET / IELTS / German / Japanese JLPT)",
    category: "licensing",
    requiredFor: "Target Country Requirements",
    tip: "Check the exact official test required by your target country before booking.",
  },
  {
    id: "mofa-attestation",
    title: "Ministry of Education, MOFA & Embassy Attestation",
    category: "attestation",
    requiredFor: "Worldwide Legalization",
    tip: "Follow the exact sequence yourself: Board/University → Ministry → MOFA → Target Embassy.",
  },
  {
    id: "medical-fitness",
    title: "Embassy-Approved Medical & TB Fitness Clearance",
    category: "attestation",
    requiredFor: "Work Visa Filing",
    tip: "Complete only at official embassy-approved medical centers at published fees.",
  },
];
