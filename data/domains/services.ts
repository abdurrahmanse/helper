import type { ServiceItem } from "@/modules/services/types";

export const serviceItems: ServiceItem[] = [
  {
    id: "international-cv",
    category: "cv",
    title: "International ATS CV",
    titleBn: "ইন্টারন্যাশনাল ATS সিভি",
    summary: "Global ATS CV & LinkedIn profile for direct job applications.",
    summaryBn: "বিদেশি কোম্পানি যেভাবে চায়—ঠিক সেভাবে ATS সিভি ও প্রোফাইল সাজানো।",
    turnaround: "3 – 5 Days",
    highlight: "ATS Ready",
    image: "/images/cv-documents-desk.webp",
    audience: "All Bangladeshi skilled professionals",
    deliverables: [
      "ATS-ready PDF & DOCX CV",
      "Cover letter & LinkedIn setup",
      "Direct-apply profile ready",
    ],
    steps: [
      "Share your current CV & target role.",
      "We format your global ATS CV.",
      "Review and start applying directly.",
    ],
  },
  {
    id: "passport-police",
    category: "documents",
    title: "e-Passport, PCC & BMET",
    titleBn: "ই-পাসপোর্ট, PCC ও BMET",
    summary: "Self-apply legal guide for e-Passport, Police Clearance & BMET.",
    summaryBn: "কোনো দালাল ছাড়াই কম খরচে নিজেই ই-পাসপোর্ট, পুলিশ ক্লিয়ারেন্স ও BMET করার গাইড।",
    turnaround: "Step-by-Step",
    highlight: "Low-Cost",
    image: "/images/visual-cv-passport.svg",
    audience: "Bangladeshi overseas applicants",
    deliverables: [
      "NID & passport name check",
      "Online e-Passport & PCC guide",
      "BMET legal clearance checklist",
    ],
    steps: [
      "Match spelling on NID & degrees.",
      "Submit official online forms yourself.",
      "Keep verified scans organized.",
    ],
  },
  {
    id: "mofa-embassy",
    category: "documents",
    title: "MOFA & Embassy Attestation",
    titleBn: "MOFA ও এম্বাসি সত্যায়ন",
    summary: "Exact board, Ministry, MOFA & embassy legalization sequence.",
    summaryBn: "দালালের পেছনে না ঘুরে শিক্ষা বোর্ড, মন্ত্রণালয়, MOFA ও এম্বাসি সত্যায়নের আসল নিয়ম।",
    turnaround: "10 – 21 Days",
    image: "/images/cv-documents-desk.webp",
    audience: "Graduates & skilled workers",
    deliverables: [
      "Board → Ministry → MOFA steps",
      "Translation & Apostille guide",
      "Official fee clarity",
    ],
    steps: [
      "Check required certificates.",
      "Complete official sequence yourself.",
      "Verify stamps before visa filing.",
    ],
  },
  {
    id: "healthcare-licensing",
    category: "credentialing",
    title: "Doctors & Nurses Licensing",
    titleBn: "ডাক্তার ও নার্স লাইসেন্সিং",
    summary: "BMDC/BNMC Good Standing, DataFlow PSV & exam roadmap.",
    summaryBn: "ডাক্তার ও নার্সদের Good Standing, DataFlow ও লাইসেন্স পরীক্ষার সহজ গাইড।",
    turnaround: "4 – 12 Weeks",
    highlight: "Healthcare",
    image: "/images/visual-healthcare.svg",
    audience: "MBBS doctors, nurses & allied health",
    deliverables: [
      "BMDC / BNMC Good Standing list",
      "DataFlow PSV & exam steps",
      "Direct hospital portal setup",
    ],
    steps: [
      "Verify country license criteria.",
      "Prepare degrees & Good Standing.",
      "Book exams & apply directly.",
    ],
  },
  {
    id: "application-management",
    category: "applications",
    title: "Job Search & Direct Apply",
    titleBn: "জব খোঁজা ও সরাসরি আবেদন",
    summary: "Find genuine overseas jobs and apply directly without brokers.",
    summaryBn: "দালাল ছাড়াই কোম্পানির আসল ওয়েবসাইটে জব খুঁজে নিজেই আবেদন করার উপায়।",
    turnaround: "Ongoing",
    highlight: "Zero Brokers",
    image: "/images/visual-direct-apply.svg",
    audience: "Direct global job seekers",
    deliverables: [
      "Official job portal guides",
      "Interview & outreach templates",
      "Offer-letter scam check",
    ],
    steps: [
      "Find verified foreign vacancies.",
      "Submit ATS CV directly.",
      "Verify offer letters legally.",
    ],
  },
  {
    id: "visa-predeparture",
    category: "applications",
    title: "Legal Work Visa Guide",
    titleBn: "লিগ্যাল ওয়ার্ক ভিসা গাইড",
    summary: "Embassy checklist, BMET smart card & low-cost departure prep.",
    summaryBn: "এম্বাসি কাগজপত্র, BMET স্মার্ট কার্ড আর কম খরচে নিরাপদে বিদেশে যাওয়ার প্রস্তুতি।",
    turnaround: "2 – 6 Weeks",
    image: "/images/country-uk-europe.webp",
    audience: "Offer holders going abroad legally",
    deliverables: [
      "Official embassy visa checklist",
      "BMET & bank remittance prep",
      "Safe travel checklist",
    ],
    steps: [
      "Verify sponsorship & checklist.",
      "Submit visa packet directly.",
      "Complete BMET & travel safely.",
    ],
  },
];

export function getServiceById(id: string): ServiceItem | undefined {
  return serviceItems.find((item) => item.id === id);
}


export const serviceVisualPillars = [
  {
    id: "cv" as const,
    step: "01",
    label: "International CV",
    labelBn: "ইন্টারন্যাশনাল সিভি",
    color: "text-brand-teal bg-brand-teal/10",
  },
  {
    id: "documents" as const,
    step: "02",
    label: "Passport & Attestation",
    labelBn: "পাসপোর্ট ও সত্যায়ন",
    color: "text-accent bg-accent/10",
  },
  {
    id: "credentialing" as const,
    step: "03",
    label: "Medical & Licensing",
    labelBn: "লাইসেন্সিং ও ভেরিফিকেশন",
    color: "text-brand-gold bg-brand-gold/10",
  },
  {
    id: "applications" as const,
    step: "04",
    label: "Direct Apply & Visa",
    labelBn: "সরাসরি আবেদন ও ভিসা",
    color: "text-primary bg-primary/10",
  },
] as const;

export const serviceCategoryLabels: Record<
  ServiceItem["category"],
  { label: string; labelBn: string; accentClass: string }
> = {
  cv: {
    label: "CV & Profile",
    labelBn: "সিভি ও প্রোফাইল",
    accentClass: "text-brand-teal",
  },
  documents: {
    label: "Documents",
    labelBn: "পাসপোর্ট ও সত্যায়ন",
    accentClass: "text-accent",
  },
  credentialing: {
    label: "Licensing",
    labelBn: "লাইসেন্সিং",
    accentClass: "text-brand-gold",
  },
  applications: {
    label: "Direct Apply",
    labelBn: "সরাসরি আবেদন",
    accentClass: "text-primary",
  },
};
