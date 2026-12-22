import type { ProfessionPathway } from "@/modules/professions/types";

export const professionPathways: ProfessionPathway[] = [
  {
    id: "doctors-mbbs",
    title: "Physicians & Specialist Doctors (MBBS / FCPS)",
    titleBn: "চিকিৎসক ও বিশেষজ্ঞ ডাক্তার (MBBS / FCPS)",
    sector: "healthcare",
    demandLevel: "Very High",
    topDestinations: ["United Kingdom", "UAE", "Saudi Arabia", "Germany", "Australia"],
    keyExamsOrLicenses: ["BMDC Good Standing", "OET / IELTS", "PLAB / AMC / DataFlow"],
    avgMonthlySalaryUSD: 6200,
    typicalTimelineMonths: 7,
    summary:
      "End-to-end clinical CV structuring, GMC/NHS Trac or DHA/SCFHS licensing documentation, and hospital trust application coordination.",
    summaryBn:
      "ক্লিনিক্যাল সিভি, GMC/NHS বা DHA/SCFHS লাইসেন্সিং ও সরাসরি হাসপাতাল পোর্টাল আবেদন গাইড।",
  },
  {
    id: "registered-nurses",
    title: "Registered Nurses & Midwives (BSc / Diploma)",
    titleBn: "রেজিস্টার্ড নার্স ও মিডওয়াইফ (BSc / ডিপ্লোমা)",
    sector: "healthcare",
    demandLevel: "Very High",
    topDestinations: ["United Kingdom", "Germany", "UAE", "Qatar", "Australia"],
    keyExamsOrLicenses: ["BNMC Registration", "OET / B2 German", "NMC CBT / Prometric"],
    avgMonthlySalaryUSD: 3600,
    typicalTimelineMonths: 5,
    summary:
      "Complete support for BNMC verification, hospital experience letters, DataFlow PSV, and direct healthcare employer interviews.",
    summaryBn:
      "BNMC ভেরিফিকেশন, DataFlow PSV ও সরাসরি বিদেশি হাসপাতালে আবেদনের সম্পূর্ণ গাইড।",
  },
  {
    id: "allied-health",
    title: "Pharmacists, Lab Technologists & Physiotherapists",
    titleBn: "ফার্মাসিস্ট, ল্যাব টেকনোলজিস্ট ও ফিজিওথেরাপিস্ট",
    sector: "healthcare",
    demandLevel: "High",
    topDestinations: ["UAE", "Saudi Arabia", "Qatar", "United Kingdom"],
    keyExamsOrLicenses: ["Degree Attestation", "DataFlow PSV", "DHA / MOHAP Exam"],
    avgMonthlySalaryUSD: 3100,
    typicalTimelineMonths: 4,
    summary:
      "Credential alignment, clinical logbook formatting, and Gulf health-authority licensing packet facilitation.",
    summaryBn:
      "ডিগ্রি সত্যায়ন, ক্লিনিক্যাল লগবুক ও গালফ হেলথ অথরিটি লাইসেন্সিং ডকুমেন্ট গাইড।",
  },
  {
    id: "civil-mechanical-engineers",
    title: "Civil, Electrical & Mechanical Engineers",
    titleBn: "সিভিল, ইলেকট্রিক্যাল ও মেকানিক্যাল ইঞ্জিনিয়ার",
    sector: "engineering",
    demandLevel: "High",
    topDestinations: ["Germany", "UAE", "Saudi Arabia", "Qatar", "Canada"],
    keyExamsOrLicenses: ["IEB / BSc Attestation", "ZAB / SCE Registration", "Project Portfolio"],
    avgMonthlySalaryUSD: 4400,
    typicalTimelineMonths: 5,
    summary:
      "Technical project portfolio CVs, Saudi Council of Engineers (SCE) or German ZAB recognition, and EPC employer submissions.",
    summaryBn:
      "প্রজেক্ট পোর্টফোলিও সিভি, জার্মান ZAB / সৌদি SCE স্বীকৃতি ও সরাসরি কোম্পানি আবেদন।",
  },
  {
    id: "software-it",
    title: "Software Engineers, Cloud & Data Specialists",
    titleBn: "সফটওয়্যার ইঞ্জিনিয়ার, ক্লাউড ও ডেটা স্পেশালিস্ট",
    sector: "technology",
    demandLevel: "Very High",
    topDestinations: ["Germany", "United Kingdom", "Canada", "Japan", "Netherlands"],
    keyExamsOrLicenses: ["EU Blue Card / Skilled Worker", "GitHub & ATS CV", "English / JLPT"],
    avgMonthlySalaryUSD: 5100,
    typicalTimelineMonths: 4,
    summary:
      "Recruiter-ready engineering resumes, EU Blue Card & UK Skilled Worker sponsorship guidance, and relocation paperwork.",
    summaryBn:
      "গ্লোবাল টেক রেজুমে, EU Blue Card ও UK Skilled Worker স্পনসরশিপ গাইডেন্স।",
  },
  {
    id: "hospitality-culinary",
    title: "Hospitality Managers, Chefs & Hotel Staff",
    titleBn: "হসপিটালিটি ম্যানেজার, শেফ ও হোটেল স্টাফ",
    sector: "hospitality",
    demandLevel: "Growing",
    topDestinations: ["UAE", "Qatar", "Malaysia", "Portugal", "Malta"],
    keyExamsOrLicenses: ["Food Safety Certs", "Police Clearance", "Work Permit Sponsorship"],
    avgMonthlySalaryUSD: 1900,
    typicalTimelineMonths: 3,
    summary:
      "Structured hospitality CVs, reference letter verification, medical & police clearance handling, and verified hotel group applications.",
    summaryBn:
      "হসপিটালিটি সিভি, রেফারেন্স লেটার, পুলিশ ক্লিয়ারেন্স ও হোটেল গ্রুপে সরাসরি আবেদন।",
  },
  {
    id: "skilled-trades",
    title: "Certified Electricians, HVAC, Welders & Caregivers",
    titleBn: "ইলেকট্রিশিয়ান, HVAC, ওয়েল্ডার ও কেয়ারগিভার",
    sector: "trades",
    demandLevel: "High",
    topDestinations: ["Japan", "Germany", "UAE", "Romania", "South Korea"],
    keyExamsOrLicenses: ["NSDA / BTEB Certificate", "SSW / EPS / Trade Test", "BMET Smart Card"],
    avgMonthlySalaryUSD: 2100,
    typicalTimelineMonths: 4,
    summary:
      "Vocational skill certificate verification, Japanese SSW / European trade pathway guidance, and transparent BMET documentation.",
    summaryBn:
      "ভোকেশনাল সার্টিফিকেট ভেরিফিকেশন, জাপান SSW ও ইউরোপীয় ট্রেড ভিসা গাইড।",
  },
];
