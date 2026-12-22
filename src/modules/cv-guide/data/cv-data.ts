import type { AtsRuleItem, CvSectionBlock } from "@/src/modules/cv-guide/types";

export const defaultCvSections: CvSectionBlock[] = [
  {
    id: "header",
    title: "Header & International Contact Bar",
    tag: "Essential",
    guidance:
      "Include +880 phone, professional email, LinkedIn URL, and visa/licensing status (e.g., GMC Eligible / DataFlow Verified). Omit photo unless applying to Germany/Gulf.",
  },
  {
    id: "summary",
    title: "3-Line Executive / Clinical Profile",
    tag: "High Impact",
    guidance:
      "Lead with years of experience, specialty or tech stack, and target registration status.",
  },
  {
    id: "licenses",
    title: "Professional Licenses & Exams",
    tag: "Doctors & Nurses",
    guidance:
      "Highlight BMDC/BNMC registration, OET/IELTS scores, PLAB, Prometric, or IEB credentials near the top.",
  },
  {
    id: "experience",
    title: "Reverse-Chronological Experience",
    tag: "ATS Core",
    guidance:
      "Use measurable outcomes: patient caseloads, ICU/ward ratios, system uptime, or project budgets.",
  },
  {
    id: "education",
    title: "Education & Equivalency",
    tag: "Verified",
    guidance:
      "List degree, university, graduation year, and equivalency note (WES / ZAB / UK ENIC if completed).",
  },
  {
    id: "skills",
    title: "Core Clinical / Technical Skills & Languages",
    tag: "Keywords",
    guidance:
      "Mirror terminology from target country job descriptions to pass automated ATS screening.",
  },
];

export const atsRuleItems: AtsRuleItem[] = [
  { id: "single-col", label: "Single-column clean layout without complex tables", points: 20 },
  { id: "keywords", label: "Matches target country clinical/technical terminology", points: 25 },
  { id: "quantified", label: "Includes quantified achievements & caseload/project metrics", points: 20 },
  { id: "no-personal", label: "Removes outdated personal data (father's name, religion, marital status)", points: 20 },
  { id: "pdf-text", label: "Exported as selectable-text PDF (not a scanned image)", points: 15 },
];
