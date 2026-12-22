import type { ProfessionPathway } from "@/src/modules/professions/types";

export const professionPathways: ProfessionPathway[] = [
  {
    id: "doctors-mbbs",
    title: "Physicians & Specialist Doctors (MBBS / FCPS)",
    sector: "healthcare",
    demandLevel: "Very High",
    topDestinations: ["United Kingdom", "UAE", "Saudi Arabia", "Germany", "Australia"],
    keyExamsOrLicenses: ["BMDC Good Standing", "OET / IELTS", "PLAB / AMC / DataFlow"],
    avgMonthlySalaryUSD: 6200,
    typicalTimelineMonths: 7,
    summary:
      "End-to-end clinical CV structuring, GMC/NHS Trac or DHA/SCFHS licensing documentation, and hospital trust application coordination.",
  },
  {
    id: "registered-nurses",
    title: "Registered Nurses & Midwives (BSc / Diploma)",
    sector: "healthcare",
    demandLevel: "Very High",
    topDestinations: ["United Kingdom", "Germany", "UAE", "Qatar", "Australia"],
    keyExamsOrLicenses: ["BNMC Registration", "OET / B2 German", "NMC CBT / Prometric"],
    avgMonthlySalaryUSD: 3600,
    typicalTimelineMonths: 5,
    summary:
      "Complete support for BNMC verification, hospital experience letters, DataFlow PSV, and direct healthcare employer interviews.",
  },
  {
    id: "allied-health",
    title: "Pharmacists, Lab Technologists & Physiotherapists",
    sector: "healthcare",
    demandLevel: "High",
    topDestinations: ["UAE", "Saudi Arabia", "Qatar", "United Kingdom"],
    keyExamsOrLicenses: ["Degree Attestation", "DataFlow PSV", "DHA / MOHAP Exam"],
    avgMonthlySalaryUSD: 3100,
    typicalTimelineMonths: 4,
    summary:
      "Credential alignment, clinical logbook formatting, and Gulf health-authority licensing packet facilitation.",
  },
  {
    id: "civil-mechanical-engineers",
    title: "Civil, Electrical & Mechanical Engineers",
    sector: "engineering",
    demandLevel: "High",
    topDestinations: ["Germany", "UAE", "Saudi Arabia", "Qatar", "Canada"],
    keyExamsOrLicenses: ["IEB / BSc Attestation", "ZAB / SCE Registration", "Project Portfolio"],
    avgMonthlySalaryUSD: 4400,
    typicalTimelineMonths: 5,
    summary:
      "Technical project portfolio CVs, Saudi Council of Engineers (SCE) or German ZAB recognition, and EPC employer submissions.",
  },
  {
    id: "software-it",
    title: "Software Engineers, Cloud & Data Specialists",
    sector: "technology",
    demandLevel: "Very High",
    topDestinations: ["Germany", "United Kingdom", "Canada", "Japan", "Netherlands"],
    keyExamsOrLicenses: ["EU Blue Card / Skilled Worker", "GitHub & ATS CV", "English / JLPT"],
    avgMonthlySalaryUSD: 5100,
    typicalTimelineMonths: 4,
    summary:
      "Recruiter-ready engineering resumes, EU Blue Card & UK Skilled Worker sponsorship guidance, and relocation paperwork.",
  },
  {
    id: "hospitality-culinary",
    title: "Hospitality Managers, Chefs & Hotel Staff",
    sector: "hospitality",
    demandLevel: "Growing",
    topDestinations: ["UAE", "Qatar", "Malaysia", "Portugal", "Malta"],
    keyExamsOrLicenses: ["Food Safety Certs", "Police Clearance", "Work Permit Sponsorship"],
    avgMonthlySalaryUSD: 1900,
    typicalTimelineMonths: 3,
    summary:
      "Structured hospitality CVs, reference letter verification, medical & police clearance handling, and verified hotel group applications.",
  },
  {
    id: "skilled-trades",
    title: "Certified Electricians, HVAC, Welders & Caregivers",
    sector: "trades",
    demandLevel: "High",
    topDestinations: ["Japan", "Germany", "UAE", "Romania", "South Korea"],
    keyExamsOrLicenses: ["NSDA / BTEB Certificate", "SSW / EPS / Trade Test", "BMET Smart Card"],
    avgMonthlySalaryUSD: 2100,
    typicalTimelineMonths: 4,
    summary:
      "Vocational skill certificate verification, Japanese SSW / European trade pathway guidance, and transparent BMET documentation.",
  },
];
