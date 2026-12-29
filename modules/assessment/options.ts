export const ASSESSMENT_PROFESSION_OPTIONS = [
  { value: "doctor", en: "Doctor (MBBS / FCPS)", bn: "ডাক্তার (MBBS / FCPS)" },
  { value: "nurse", en: "Registered Nurse", bn: "রেজিস্টার্ড নার্স" },
  { value: "allied-health", en: "Allied Health", bn: "ফার্মাসিস্ট / ল্যাব টেক" },
  { value: "engineer", en: "Engineer", bn: "ইঞ্জিনিয়ার" },
  { value: "software-it", en: "Software / IT", bn: "আইটি ও সফটওয়্যার" },
  { value: "hospitality", en: "Hospitality", bn: "হসপিটালিটি / শেফ" },
  { value: "skilled-trade", en: "Skilled Trade", bn: "দক্ষ কারিগরি পেশা" },
] as const;

export const ASSESSMENT_COUNTRY_OPTIONS = [
  { value: "Any Country", en: "Any / Other Country", bn: "যেকোনো দেশ (ওপেন)" },
  { value: "United Kingdom", en: "United Kingdom", bn: "United Kingdom" },
  { value: "Germany", en: "Germany", bn: "Germany" },
  { value: "UAE", en: "UAE", bn: "UAE" },
  { value: "Saudi Arabia", en: "Saudi Arabia", bn: "Saudi Arabia" },
  { value: "Canada", en: "Canada", bn: "Canada" },
  { value: "Australia", en: "Australia", bn: "Australia" },
  { value: "Japan", en: "Japan", bn: "Japan" },
] as const;

export const ASSESSMENT_EXPERIENCE_OPTIONS = [
  { value: "0-2", en: "0 – 2 Years", bn: "০ – ২ বছর" },
  { value: "3-5", en: "3 – 5 Years", bn: "৩ – ৫ বছর" },
  { value: "6-10", en: "6 – 10 Years", bn: "৬ – ১০ বছর" },
  { value: "10+", en: "10+ Years", bn: "১০+ বছর" },
] as const;
