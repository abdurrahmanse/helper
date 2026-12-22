import type { DocumentChecklistItem } from "@/src/modules/documents/types";

export const documentChecklistData: DocumentChecklistItem[] = [
  {
    id: "epassport",
    title: "Valid e-Passport (18+ months validity remaining)",
    category: "identity",
    requiredFor: "All Destinations",
    tip: "Ensure your full name and date of birth match your NID and academic certificates exactly.",
  },
  {
    id: "nid-birth",
    title: "Smart NID & English Digital Birth Certificate",
    category: "identity",
    requiredFor: "All Destinations",
    tip: "Needed for e-Passport renewal, Police Clearance, and embassy family sponsorship.",
  },
  {
    id: "pcc",
    title: "Bangladesh Police Clearance Certificate (PCC)",
    category: "identity",
    requiredFor: "UK, EU, Gulf, Canada",
    tip: "Apply online via pcc.police.gov.bd; usually valid for 3–6 months depending on the embassy.",
  },
  {
    id: "degree-transcripts",
    title: "University Degree Certificates & Sealed Transcripts",
    category: "education",
    requiredFor: "Doctors, Nurses, Engineers, IT",
    tip: "Keep both original copies and high-resolution 300 DPI color scans.",
  },
  {
    id: "experience-letters",
    title: "Employer Experience & Clinical Logbook Letters",
    category: "education",
    requiredFor: "Skilled & Healthcare Roles",
    tip: "Must be on official hospital/company letterhead with HR contact, exact dates, and weekly hours.",
  },
  {
    id: "bmdc-bnmc",
    title: "BMDC / BNMC / IEB Registration & Good Standing Certificate",
    category: "licensing",
    requiredFor: "Doctors, Nurses & Engineers",
    tip: "Good Standing certificates are typically time-sensitive (valid 3 months) — time this right before filing.",
  },
  {
    id: "language-score",
    title: "Language Score Report (OET / IELTS / German B1-B2 / JLPT)",
    category: "licensing",
    requiredFor: "UK, Germany, Canada, Japan",
    tip: "Confirm whether UKVI Academic, General Training, or OET Medicine/Nursing is required.",
  },
  {
    id: "mofa-attestation",
    title: "Ministry of Education & MOFA Attestation / Apostille",
    category: "attestation",
    requiredFor: "Gulf & European Corridors",
    tip: "Sequence matters: University Verification → Ministry of Education → MOFA → Target Embassy.",
  },
  {
    id: "medical-fitness",
    title: "GAMCA / Embassy-Approved Medical & TB Clearance",
    category: "attestation",
    requiredFor: "Gulf, UK, Canada, Japan",
    tip: "Only complete at embassy-listed medical centers in Dhaka, Chattogram, or Sylhet.",
  },
];
