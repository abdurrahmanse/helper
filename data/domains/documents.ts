import type { DocumentChecklistItem } from "@/modules/documents/types";

export const documentChecklistData: DocumentChecklistItem[] = [
  {
    id: "epassport",
    title: "Bangladeshi e-Passport (18+ mos valid)",
    category: "identity",
    requiredFor: "All Countries",
    tip: "Apply via epassport.gov.bd; match name with NID.",
  },
  {
    id: "nid-birth",
    title: "Smart NID & English Birth Certificate",
    category: "identity",
    requiredFor: "All Countries",
    tip: "Required for e-Passport, PCC & embassy checks.",
  },
  {
    id: "pcc",
    title: "Online Police Clearance (PCC)",
    category: "identity",
    requiredFor: "All Countries",
    tip: "Apply yourself at pcc.police.gov.bd — no brokers.",
  },
  {
    id: "bmet-smartcard",
    title: "BMET Clearance (Ami Probashi)",
    category: "identity",
    requiredFor: "Legal BD Manpower",
    tip: "Ensures legal protection & official remittance benefits.",
  },
  {
    id: "degree-transcripts",
    title: "Degrees, BTEB/NSDA & Transcripts",
    category: "education",
    requiredFor: "All Professions",
    tip: "Keep originals + 300 DPI color scans ready.",
  },
  {
    id: "experience-letters",
    title: "Employer Experience Letters",
    category: "education",
    requiredFor: "Skilled Roles",
    tip: "Official letterhead with HR contact & dates.",
  },
  {
    id: "bmdc-bnmc",
    title: "BMDC / BNMC / IEB & Good Standing",
    category: "licensing",
    requiredFor: "Doctors, Nurses, Eng",
    tip: "Valid ~3 months; request close to filing.",
  },
  {
    id: "language-score",
    title: "Language Score (OET / IELTS / JLPT)",
    category: "licensing",
    requiredFor: "Target Country",
    tip: "Verify exact required test before booking.",
  },
  {
    id: "mofa-attestation",
    title: "Ministry, MOFA & Embassy Attestation",
    category: "attestation",
    requiredFor: "Worldwide",
    tip: "Board → Ministry → MOFA → Target Embassy.",
  },
  {
    id: "medical-fitness",
    title: "Approved Medical & TB Clearance",
    category: "attestation",
    requiredFor: "Work Visa",
    tip: "Use only embassy-listed medical centers.",
  },
];

export const scamRedFlagData = [
  {
    id: "upfront-fee",
    label: "Asked to pay upfront money for an interview or offer letter",
    labelBn: "ইন্টারভিউ বা অফার লেটারের জন্য অগ্রিম টাকা চাওয়া হয়েছে",
  },
  {
    id: "free-email",
    label: "Offer came from a personal Gmail/Yahoo or unknown WhatsApp",
    labelBn: "অফিশিয়াল ডোমেইন ছাড়া ব্যক্তিগত Gmail বা হোয়াটসঅ্যাপ থেকে অফার এসেছে",
  },
  {
    id: "hold-passport",
    label: "Broker or agency demands to keep your original passport",
    labelBn: "দালাল বা এজেন্সি আপনার মূল পাসপোর্ট জমা রাখতে বলছে",
  },
  {
    id: "no-official-post",
    label: "Job is not listed on the employer's official website or portal",
    labelBn: "কোম্পানির অফিশিয়াল ওয়েবসাইট বা পোর্টালে এই চাকরির কোনো অস্তিত্ব নেই",
  },
  {
    id: "guaranteed-visa",
    label: "Promises '100% guaranteed visa' without interview or skills",
    labelBn: "ইন্টারভিউ বা যোগ্যতা ছাড়াই '১০০% গ্যারান্টেড ভিসা' দেওয়ার প্রতিশ্রুতি",
  },
] as const;


export const documentCategoryTabs = [
  { value: "all", label: "All", labelBn: "সব" },
  { value: "identity", label: "Passport & BMET", labelBn: "পাসপোর্ট ও BMET" },
  { value: "education", label: "Education", labelBn: "শিক্ষা" },
  { value: "licensing", label: "Licensing", labelBn: "লাইসেন্স" },
  { value: "attestation", label: "MOFA & Medical", labelBn: "সত্যায়ন" },
] as const;
