import type { ServiceItem, ServicePackage } from "@/src/modules/services/types";

export const serviceItems: ServiceItem[] = [
  {
    id: "international-cv",
    category: "cv",
    title: "International ATS & Clinical CV Architecture",
    summary:
      "Country-calibrated CVs tailored for NHS (UK), Europass (Germany/EU), DHA/SCFHS (Gulf), and Canadian/Australian employer portals.",
    turnaround: "3 – 5 Business Days",
    highlight: "94% recruiter parse rate",
    deliverables: [
      "ATS-verified PDF & editable DOCX formats",
      "Role-specific clinical/technical impact bullets",
      "Matching cover letter & LinkedIn headline rewrite",
    ],
  },
  {
    id: "passport-police",
    category: "documents",
    title: "e-Passport & Police Clearance Facilitation",
    summary:
      "Step-by-step guidance for new e-Passports, renewal corrections (name/NID alignment), and online Police Clearance Certificate (PCC) filing.",
    turnaround: "Guided End-to-End",
    deliverables: [
      "NID, birth certificate & passport consistency audit",
      "Online e-Passport & PCC application preparation",
      "Appointment scheduling & document folder assembly",
    ],
  },
  {
    id: "mofa-embassy",
    category: "documents",
    title: "Notarization, Education Board & MOFA Attestation",
    summary:
      "Structured roadmap and desk coordination for university transcript verification, Ministry of Education, MOFA, and target embassy legalization.",
    turnaround: "10 – 21 Business Days",
    deliverables: [
      "Complete legalization sequence chart by country",
      "Certified translation coordination (German, Arabic, Japanese)",
      "Apostille & embassy slot tracking",
    ],
  },
  {
    id: "healthcare-licensing",
    category: "credentialing",
    title: "Healthcare Licensing & Verification (BMDC, DataFlow, NMC/GMC)",
    summary:
      "Dedicated support for Bangladeshi doctors, nurses, and allied health professionals navigating Primary Source Verification and exam bookings.",
    turnaround: "4 – 12 Weeks",
    highlight: "Doctor & Nurse specialist desk",
    deliverables: [
      "BMDC / BNMC Good Standing Certificate checklist",
      "DataFlow PSV & EPIC/ECFMG account filing",
      "OET / IELTS / PLAB / Prometric exam timeline planning",
    ],
  },
  {
    id: "application-management",
    category: "applications",
    title: "Direct Employer & Portal Application Management",
    summary:
      "Targeted job-portal submissions, recruiter outreach packs, interview coaching, and offer-letter verification to keep you safe from scams.",
    turnaround: "Ongoing until offer",
    deliverables: [
      "Weekly curated vacancy shortlist in target corridor",
      "Employer & license authenticity verification",
      "Mock technical & HR interview preparation",
    ],
  },
  {
    id: "visa-predeparture",
    category: "applications",
    title: "Work Visa Filing & Pre-Departure Briefing",
    summary:
      "Complete visa packet compilation, financial/sponsor document review, BMET smart card guidance, and arrival readiness briefing.",
    turnaround: "2 – 6 Weeks",
    deliverables: [
      "Embassy visa checklist & SOP/cover letter review",
      "BMET & pre-departure clearance guidance",
      "Housing, banking & arrival checklist",
    ],
  },
];

export const servicePackages: ServicePackage[] = [
  {
    id: "starter-cv",
    name: "Career Launchpad",
    badge: "CV & Readiness",
    description:
      "Ideal for professionals who need an international-grade CV, LinkedIn optimization, and a clear country roadmap.",
    priceBDT: 6500,
    priceUSD: 55,
    features: [
      "International ATS-compliant CV + Cover Letter",
      "LinkedIn profile optimization for overseas recruiters",
      "1-on-1 Country & Visa Eligibility Consultation",
      "Personalized Document Readiness Checklist",
    ],
  },
  {
    id: "full-facilitation",
    name: "End-to-End Facilitation",
    badge: "Most Popular",
    popular: true,
    description:
      "Complete guidance from CV drafting and passport/attestation coordination through active employer applications.",
    priceBDT: 24500,
    priceUSD: 205,
    features: [
      "Everything in Career Launchpad",
      "e-Passport, PCC & MOFA attestation step-by-step handling",
      "Credentialing desk (DataFlow / Statement of Comparability)",
      "60-day guided employer & portal application management",
      "2 Mock Interviews + Offer Letter Authenticity Check",
    ],
  },
  {
    id: "clinical-executive",
    name: "Medical & Senior Specialist",
    badge: "Doctors & Nurses",
    description:
      "High-touch facilitation built specifically for MBBS/FCPS doctors, registered nurses, and senior engineers.",
    priceBDT: 39000,
    priceUSD: 325,
    features: [
      "Dedicated Healthcare / Senior Specialist Case Manager",
      "BMDC / BNMC Good Standing + DataFlow / EPIC / NMC setup",
      "NHS Trac, German Approbation, or DHA/SCFHS portal filing",
      "Full family dependent visa & pre-departure documentation",
      "Priority WhatsApp & Dhaka desk support until departure",
    ],
  },
];
