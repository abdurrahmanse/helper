import type { ServiceItem, ServicePackage } from "@/modules/services/types";

export const serviceItems: ServiceItem[] = [
  {
    id: "international-cv",
    category: "cv",
    title: "International ATS & Clinical CV Architecture",
    summary:
      "Country-calibrated CVs tailored for NHS (UK), Europass (Germany/EU), DHA/SCFHS (Gulf), and Canadian/Australian employer portals.",
    turnaround: "3 – 5 Business Days",
    highlight: "ATS Verified",
    image: "/images/cv-documents-desk.jpg",
    audience: "Doctors, nurses, engineers, IT & skilled professionals worldwide",
    deliverables: [
      "ATS-verified PDF & editable DOCX formats",
      "Role-specific clinical/technical impact bullets",
      "Matching cover letter & LinkedIn headline rewrite",
    ],
    steps: [
      "Share your current CV, degree details, and target country.",
      "We restructure layout, keywords, and measurable impact for global ATS.",
      "Review together and receive final PDF + editable files.",
    ],
  },
  {
    id: "passport-police",
    category: "documents",
    title: "e-Passport & Police Clearance Guidance",
    summary:
      "Step-by-step guidance for new e-Passports, name/record alignment, and online Police Clearance Certificate (PCC) preparation.",
    turnaround: "Guided End-to-End",
    image: "/images/visual-cv-passport.svg",
    audience: "First-time international applicants & renewals",
    deliverables: [
      "ID, birth certificate & passport consistency audit",
      "Online e-Passport & PCC application preparation",
      "Appointment checklist & document folder order",
    ],
    steps: [
      "Audit spelling and dates across ID, passport, and certificates.",
      "Prepare your official online e-Passport and PCC forms cleanly.",
      "Organize verified originals and 300 DPI digital scans.",
    ],
  },
  {
    id: "mofa-embassy",
    category: "documents",
    title: "Notarization, Education & Embassy Attestation",
    summary:
      "Clear roadmap for university transcript verification, Ministry of Education, MOFA, Apostille, and target embassy legalization.",
    turnaround: "10 – 21 Business Days",
    image: "/images/cv-documents-desk.jpg",
    audience: "Applicants targeting Europe, Gulf, Canada & APAC",
    deliverables: [
      "Complete legalization sequence chart by country",
      "Certified translation guidance (German, Arabic, Japanese)",
      "Apostille & embassy appointment checklist",
    ],
    steps: [
      "Confirm which documents require legalization for your target country.",
      "Follow the exact board → ministry → embassy sequence with zero rework.",
      "Verify every stamp and translation before visa submission.",
    ],
  },
  {
    id: "healthcare-licensing",
    category: "credentialing",
    title: "Healthcare Licensing & Verification",
    summary:
      "Dedicated guidance for doctors, nurses, and allied health professionals navigating Primary Source Verification, Good Standing, and exam bookings.",
    turnaround: "4 – 12 Weeks",
    highlight: "Doctors & Nurses",
    image: "/images/visual-healthcare.svg",
    audience: "MBBS/FCPS doctors, registered nurses, pharmacists & allied health",
    deliverables: [
      "Good Standing & licensing registration checklist",
      "DataFlow PSV & EPIC/ECFMG account guidance",
      "OET / IELTS / PLAB / Prometric timeline planning",
    ],
    steps: [
      "Verify licensing eligibility for UK (GMC/NMC), Gulf (DHA/SCFHS), or EU.",
      "Compile degree, clinical logbook, and Good Standing documentation.",
      "Map exam dates and direct hospital portal readiness.",
    ],
  },
  {
    id: "application-management",
    category: "applications",
    title: "Direct Employer & Portal Application Guidance",
    summary:
      "Tutorials and support for applying directly to official hospital trusts, corporate career pages, and government portals without middlemen.",
    turnaround: "Ongoing Guidance",
    image: "/images/visual-direct-apply.svg",
    audience: "Professionals ready to apply directly abroad",
    deliverables: [
      "Official portal walkthroughs (NHS Trac, EURES, Make it in Germany)",
      "Supporting information & recruiter outreach templates",
      "Interview prep & offer-letter authenticity checks",
    ],
    steps: [
      "Shortlist verified official employer portals in your target corridor.",
      "Tailor your profile and supporting statements to each role.",
      "Prepare for online HR & technical/clinical interviews.",
    ],
  },
  {
    id: "visa-predeparture",
    category: "applications",
    title: "Work Visa Filing & Pre-Departure Clarity",
    summary:
      "Structured visa document checklists, sponsorship overview, PR pathway education, and arrival readiness guidance.",
    turnaround: "2 – 6 Weeks",
    image: "/images/country-uk-europe.jpg",
    audience: "Offer holders & skilled visa applicants",
    deliverables: [
      "Official embassy visa checklist & cover letter review",
      "Work visa & PR pathway educational breakdown",
      "Arrival, housing & relocation preparation guide",
    ],
    steps: [
      "Cross-check your sponsorship letter and financial/medical documents.",
      "Assemble your embassy submission packet in official order.",
      "Review pre-departure and first-week settlement checklist.",
    ],
  },
];

export function getServiceById(id: string): ServiceItem | undefined {
  return serviceItems.find((item) => item.id === id);
}

export const servicePackages: ServicePackage[] = [];
