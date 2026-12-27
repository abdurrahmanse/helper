import type { AtsRuleItem, CvSectionBlock } from "@/modules/cv-guide/types";

export const defaultCvSections: CvSectionBlock[] = [
  {
    id: "header",
    title: "Contact Header",
    tag: "Essential",
    guidance: "+880 phone, email, LinkedIn & license status.",
  },
  {
    id: "summary",
    title: "2-Line Summary",
    tag: "High Impact",
    guidance: "Years of experience, core skill & target role.",
  },
  {
    id: "licenses",
    title: "Licenses & Exams",
    tag: "Verified",
    guidance: "BMDC, BNMC, IEB, NSDA, OET/IELTS or DataFlow.",
  },
  {
    id: "experience",
    title: "Work Experience",
    tag: "ATS Core",
    guidance: "Short bullet points with measurable results.",
  },
  {
    id: "education",
    title: "Education",
    tag: "Degrees",
    guidance: "Degree, institute, year & equivalency.",
  },
  {
    id: "skills",
    title: "Skills & Languages",
    tag: "Keywords",
    guidance: "Match keywords from official job posts.",
  },
];

export const atsRuleItems: AtsRuleItem[] = [
  { id: "single-col", label: "Clean single-column layout", points: 20 },
  { id: "keywords", label: "Matches job keywords", points: 25 },
  { id: "quantified", label: "Clear measurable results", points: 20 },
  { id: "no-personal", label: "No biodata (religion, marital status)", points: 20 },
  { id: "pdf-text", label: "Selectable-text PDF", points: 15 },
];
