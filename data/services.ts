import type { ServiceItem } from "@/modules/services/types";

export const serviceItems: ServiceItem[] = [
  {
    id: "international-cv",
    category: "cv",
    title: "International ATS CV & Skilled Manpower Profile",
    titleBn: "ইন্টারন্যাশনাল ATS সিভি ও দক্ষ ম্যানপাওয়ার প্রোফাইল",
    summary:
      "Recruiter-ready international CVs and LinkedIn profiles so Bangladeshi professionals can apply directly to foreign employers without agencies.",
    summaryBn:
      "এজেন্সি ছাড়াই সরাসরি বিদেশি কোম্পানিতে আবেদনের জন্য আন্তর্জাতিক মানের ATS সিভি ও প্রোফাইল।",
    turnaround: "3 – 5 Days",
    highlight: "ATS Verified",
    image: "/images/cv-documents-desk.jpg",
    audience: "Bangladeshi doctors, nurses, engineers, IT & skilled manpower",
    deliverables: [
      "ATS-verified PDF & editable DOCX international CV",
      "Country-calibrated cover letter & LinkedIn headline",
      "Zero-broker direct-apply profile setup",
    ],
    steps: [
      "Share your current CV, skills, and target profession.",
      "We structure your global ATS CV and direct-apply profile.",
      "Review together and start applying directly worldwide.",
    ],
  },
  {
    id: "passport-police",
    category: "documents",
    title: "e-Passport, Police Clearance & BMET Legal Guide",
    titleBn: "ই-পাসপোর্ট, পুলিশ ক্লিয়ারেন্স ও BMET লিগ্যাল গাইড",
    summary:
      "Complete low-cost guidance for Bangladeshi e-Passport, online Police Clearance (PCC), and official BMET / Ami Probashi legal emigration steps.",
    summaryBn:
      "দালাল ছাড়াই নিজেই কম খরচে ই-পাসপোর্ট, অনলাইন পুলিশ ক্লিয়ারেন্স (PCC) ও BMET লিগ্যাল প্রসেস গাইড।",
    turnaround: "Step-by-Step",
    highlight: "Low-Cost Legal",
    image: "/images/visual-cv-passport.svg",
    audience: "Bangladeshi applicants preparing legal overseas documents",
    deliverables: [
      "NID, birth certificate & e-Passport name-alignment check",
      "Online e-Passport & PCC self-application guide",
      "Official BMET & legal emigration checklist",
    ],
    steps: [
      "Verify spelling and dates across NID, passport, and certificates.",
      "Complete official online e-Passport and PCC forms yourself at government fee.",
      "Organize verified originals and 300 DPI scans cleanly.",
    ],
  },
  {
    id: "mofa-embassy",
    category: "documents",
    title: "Education Board, MOFA & Embassy Attestation",
    titleBn: "শিক্ষা বোর্ড, MOFA ও এম্বাসি সত্যায়ন গাইড",
    summary:
      "Exact self-service sequence for university verification, Ministry of Education, MOFA, Apostille, and embassy legalization—saving heavy broker fees.",
    summaryBn:
      "দালালের অতিরিক্ত খরচ ছাড়াই বিশ্ববিদ্যালয়, শিক্ষা মন্ত্রণালয়, MOFA ও এম্বাসি সত্যায়নের সঠিক ধাপ।",
    turnaround: "10 – 21 Days",
    image: "/images/cv-documents-desk.jpg",
    audience: "Bangladeshi graduates & skilled workers targeting any country",
    deliverables: [
      "Exact board → Ministry → MOFA → Embassy sequence",
      "Certified translation & Apostille guidance",
      "Official fee clarity so you never overpay brokers",
    ],
    steps: [
      "Identify which certificates need legalization for your target country.",
      "Follow the exact government sequence yourself with zero rework.",
      "Verify every stamp before embassy visa submission.",
    ],
  },
  {
    id: "healthcare-licensing",
    category: "credentialing",
    title: "Doctors, Nurses & Skilled Licensing Guidance",
    titleBn: "ডাক্তার, নার্স ও দক্ষ পেশাজীবী লাইসেন্সিং গাইড",
    summary:
      "Dedicated roadmap for Bangladeshi doctors, nurses, engineers, and technicians handling BMDC/BNMC Good Standing, DataFlow PSV, and licensing exams.",
    summaryBn:
      "বাংলাদেশি ডাক্তার, নার্স ও ইঞ্জিনিয়ারদের Good Standing, DataFlow PSV ও লাইসেন্সিং পরীক্ষার গাইড।",
    turnaround: "4 – 12 Weeks",
    highlight: "Skilled Manpower",
    image: "/images/visual-healthcare.svg",
    audience: "Bangladeshi MBBS doctors, BSc/Diploma nurses & allied health",
    deliverables: [
      "BMDC / BNMC / IEB verification & Good Standing checklist",
      "DataFlow PSV & official exam registration roadmap",
      "Direct hospital & employer portal readiness",
    ],
    steps: [
      "Confirm licensing criteria for your target country.",
      "Compile verified degrees, clinical logbook, and Good Standing.",
      "Book official exams and apply straight to employers.",
    ],
  },
  {
    id: "application-management",
    category: "applications",
    title: "Overseas Job Search & Broker-Free Direct Apply",
    titleBn: "বিদেশে জব খোঁজা ও দালাল ছাড়াই সরাসরি আবেদন",
    summary:
      "Learn how to find genuine overseas vacancies and apply directly to official foreign employers and government portals—paying zero broker commission.",
    summaryBn:
      "কোনো দালাল বা এজেন্সি ছাড়াই অফিশিয়াল পোর্টালে বিদেশে জব খোঁজা ও সরাসরি আবেদন করার কৌশল।",
    turnaround: "Ongoing Guide",
    highlight: "Zero Brokers",
    image: "/images/visual-direct-apply.svg",
    audience: "Bangladeshi manpower applying directly to foreign employers",
    deliverables: [
      "Verified official job portal walkthroughs worldwide",
      "Direct employer outreach & interview preparation",
      "Offer-letter authenticity & scam-check guide",
    ],
    steps: [
      "Find genuine vacancies on verified foreign employer portals.",
      "Submit your ATS CV and supporting statement directly.",
      "Verify any offer letter legally before taking the next step.",
    ],
  },
  {
    id: "visa-predeparture",
    category: "applications",
    title: "Legal Work Visa & Low-Cost Migration Readiness",
    titleBn: "লিগ্যাল ওয়ার্ক ভিসা ও কম খরচে বিদেশ যাত্রা",
    summary:
      "Transparent embassy visa checklist, legal BMET clearance, and pre-departure preparation so Bangladeshi manpower travels safely and boosts remittances.",
    summaryBn:
      "সঠিক ভিসা ফাইলিং, BMET ক্লিয়ারেন্স ও কম খরচে নিরাপদ বিদেশ যাত্রার সম্পূর্ণ প্রস্তুতি।",
    turnaround: "2 – 6 Weeks",
    image: "/images/country-uk-europe.jpg",
    audience: "Offer holders & Bangladeshi skilled workers going abroad legally",
    deliverables: [
      "Official embassy work-visa document checklist",
      "BMET smart card & legal bank-remittance readiness",
      "Safe pre-departure & arrival checklist",
    ],
    steps: [
      "Verify employer sponsorship and official embassy checklist.",
      "Submit your legal work-visa packet directly to the embassy/VFS.",
      "Complete BMET clearance and travel safely at minimal cost.",
    ],
  },
];

export function getServiceById(id: string): ServiceItem | undefined {
  return serviceItems.find((item) => item.id === id);
}
