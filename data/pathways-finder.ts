export type FinderRole = "doctor" | "nurse" | "engineer" | "it" | "trades";
export type FinderRegion = "uk" | "germany" | "uae" | "canada" | "japan";

export interface PathwaySnapshot {
  visa: { bn: string; en: string };
  requirement: { bn: string; en: string };
  portal: string;
  portalUrl: string;
  timeline: { bn: string; en: string };
}

export const finderRoles: { value: FinderRole; bn: string; en: string }[] = [
  { value: "doctor", bn: "ডাক্তার (MBBS/FCPS)", en: "Doctor (MBBS/FCPS)" },
  { value: "nurse", bn: "নার্স (BSc/Diploma)", en: "Registered Nurse" },
  { value: "engineer", bn: "ইঞ্জিনিয়ার", en: "Engineer" },
  { value: "it", bn: "আইটি / সফটওয়্যার", en: "IT & Software" },
  { value: "trades", bn: "দক্ষ কারিগরি পেশা", en: "Skilled Trades" },
];

export const finderRegions: { value: FinderRegion; bn: string; en: string }[] = [
  { value: "uk", bn: "যুক্তরাজ্য (UK)", en: "United Kingdom" },
  { value: "germany", bn: "জার্মানি (Germany)", en: "Germany" },
  { value: "uae", bn: "ইউএই (Dubai/UAE)", en: "UAE (Dubai)" },
  { value: "canada", bn: "কানাডা (Canada)", en: "Canada" },
  { value: "japan", bn: "জাপান (Japan)", en: "Japan" },
];

export const roleFocusBadges: Record<FinderRole, { bn: string; en: string }> = {
  doctor: {
    bn: "ক্লিনিক্যাল সিভি • BMDC / GMC / DHA লাইসেন্স",
    en: "Clinical CV • BMDC / GMC / DHA Licensing",
  },
  nurse: {
    bn: "নার্সিং পোর্টফোলিও • BNMC / NMC / DataFlow",
    en: "Nursing Portfolio • BNMC / NMC / DataFlow",
  },
  engineer: {
    bn: "প্রজেক্ট সিভি • ZAB / IEB / SCE স্বীকৃতি",
    en: "Project CV • ZAB / IEB / SCE Recognition",
  },
  it: {
    bn: "টেক রেজুমে • সরাসরি গ্লোবাল কোম্পানি স্পনসরশিপ",
    en: "Tech Resume • Direct Global Employer Sponsorship",
  },
  trades: {
    bn: "স্কিল সার্টিফিকেট • SSW / ট্রেড টেস্ট প্রস্তুতি",
    en: "Skill Certificates • SSW / Trade Test Prep",
  },
};

export const pathwaySnapshots: Record<FinderRegion, PathwaySnapshot> = {
  uk: {
    visa: { bn: "Health & Care / Skilled Worker ভিসা", en: "Health & Care / Skilled Worker Visa" },
    requirement: { bn: "OET / IELTS UKVI + GMC/NMC বা CoS স্পনসরশিপ", en: "OET / IELTS UKVI + GMC/NMC or CoS Sponsorship" },
    portal: "NHS Jobs & GOV.UK",
    portalUrl: "https://www.jobs.nhs.uk",
    timeline: { bn: "৩ – ৬ মাস", en: "3 – 6 Months" },
  },
  germany: {
    visa: { bn: "Chancenkarte / EU Blue Card", en: "Chancenkarte / EU Blue Card" },
    requirement: { bn: "Anabin / ZAB ডিগ্রি স্বীকৃতি + B1/B2 জার্মান বা ইংলিশ (IT)", en: "Anabin / ZAB Recognition + B1/B2 German or English (IT)" },
    portal: "Make it in Germany",
    portalUrl: "https://www.make-it-in-germany.com",
    timeline: { bn: "৪ – ৬ মাস", en: "4 – 6 Months" },
  },
  uae: {
    visa: { bn: "Employment / Green Skilled রেসিডেন্সি", en: "Employment / Green Skilled Residency" },
    requirement: { bn: "DataFlow PSV + DHA/MOHAP লাইসেন্স + MOFA সত্যায়ন", en: "DataFlow PSV + DHA/MOHAP License + MOFA Attestation" },
    portal: "DHA Sheryan Portal",
    portalUrl: "https://www.dha.gov.ae",
    timeline: { bn: "২ – ৪ মাস", en: "2 – 4 Months" },
  },
  canada: {
    visa: { bn: "Express Entry (Healthcare / STEM) PR", en: "Express Entry (Healthcare / STEM) PR" },
    requirement: { bn: "IELTS General CLB 7+ + WES ECA + Police Clearance", en: "IELTS General CLB 7+ + WES ECA + Police Clearance" },
    portal: "IRCC Express Entry",
    portalUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
    timeline: { bn: "৬ – ১২ মাস", en: "6 – 12 Months" },
  },
  japan: {
    visa: { bn: "Specified Skilled Worker (SSW) / Engineer", en: "Specified Skilled Worker (SSW) / Engineer Visa" },
    requirement: { bn: "JLPT N4/N3 + স্কিল টেস্ট + Certificate of Eligibility", en: "JLPT N4/N3 + Skill Test + Certificate of Eligibility" },
    portal: "SSW Japan Portal",
    portalUrl: "https://www.ssw.go.jp",
    timeline: { bn: "৩ – ৫ মাস", en: "3 – 5 Months" },
  },
};
