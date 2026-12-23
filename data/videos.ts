import type { VideoGuide } from "@/modules/media/types";

export const creatorChannels = {
  youtube: {
    name: "HELPER — BD Manpower Guide",
    handle: "@HELPERGlobalCareers",
    url: "https://youtube.com",
    focus: "Broker-free overseas job search, legal processes & low-cost migration",
  },
  facebook: {
    name: "HELPER — Bangladesh Manpower",
    handle: "fb.com/HELPERGlobalCareers",
    url: "https://facebook.com",
    focus: "Daily reels on legal migration, CV tips & anti-broker awareness",
  },
} as const;

export const videoGuides: VideoGuide[] = [
  {
    id: "uk-nhs-direct",
    title: "Find Overseas Jobs & Apply Directly Without Brokers (Zero Agency Fees)",
    platform: "youtube",
    category: "Direct Apply",
    duration: "18:42",
    viewsLabel: "42K views",
    publishedLabel: "2 weeks ago",
    thumbnail: "/images/country-uk-europe.jpg",
    summary:
      "A complete screen-by-screen tutorial showing Bangladeshi manpower how to search genuine foreign employer portals and apply directly at minimal cost—without paying any agency or broker.",
    chapters: [
      { time: "00:00", label: "Why direct legal applications save lakhs of taka" },
      { time: "04:15", label: "Finding verified foreign employer portals worldwide" },
      { time: "09:30", label: "Submitting your ATS CV & supporting statement cleanly" },
      { time: "14:50", label: "Checking offer-letter authenticity & legal work visa steps" },
    ],
    keyTakeaways: [
      "Never pay an unauthorized broker for a job interview—genuine foreign employers do not charge fees.",
      "Keep your passport, email, and portal login 100% under your own control.",
      "Legal low-cost migration protects your family and strengthens Bangladesh's remittances.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "gulf-canada-docs",
    title: "e-Passport, Police Clearance, MOFA & BMET: Legal Low-Cost Sequence",
    platform: "youtube",
    category: "Legal Process",
    duration: "15:18",
    viewsLabel: "31K views",
    publishedLabel: "1 month ago",
    thumbnail: "/images/cv-documents-desk.jpg",
    summary:
      "Complete step-by-step guide to processing Bangladeshi e-Passport, online PCC, Ministry/MOFA attestation, and BMET clearance yourself at official government fees.",
    chapters: [
      { time: "00:00", label: "Fixing NID, passport & certificate spelling mismatches" },
      { time: "05:10", label: "Online Police Clearance & MOFA attestation sequence" },
      { time: "10:05", label: "Official BMET smart card & legal departure checklist" },
    ],
    keyTakeaways: [
      "Align name and date of birth across NID, passport, and degrees before applying.",
      "Follow the official government sequence yourself to avoid broker markups.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "ats-cv-mistakes",
    title: "International ATS CV for Bangladeshi Manpower (Live Before & After)",
    platform: "facebook",
    category: "CV & Profile",
    duration: "06:24",
    viewsLabel: "68K views",
    publishedLabel: "1 week ago",
    thumbnail: "/images/engineering-tech.jpg",
    summary:
      "Fast-paced breakdown fixing the #1 reason Bangladeshi applicants get rejected abroad—turning outdated biodata into a global ATS-ready CV.",
    chapters: [
      { time: "00:00", label: "5 biodata mistakes foreign recruiters reject instantly" },
      { time: "02:35", label: "Live rewrite into a clean international ATS format" },
      { time: "04:50", label: "Exporting a recruiter-ready PDF for direct portals" },
    ],
    keyTakeaways: [
      "Remove father's name, religion, marital status, and decorative tables.",
      "Highlight verified skills, licenses, and measurable work experience.",
    ],
    externalUrl: "https://facebook.com",
  },
  {
    id: "germany-chancenkarte",
    title: "Any Country Legal Work Visa Reality: Doctors, Nurses, Engineers & Trades",
    platform: "facebook",
    category: "Manpower Guide",
    duration: "08:50",
    viewsLabel: "29K views",
    publishedLabel: "3 weeks ago",
    thumbnail: "/images/country-gulf-canada.jpg",
    summary:
      "Honest breakdown of how Bangladeshi skilled manpower can legally prepare for Europe, Gulf, North America, or Asia-Pacific without falling into agency traps.",
    chapters: [
      { time: "00:00", label: "Choosing the right legal work-visa pathway for your skill" },
      { time: "03:20", label: "Language & trade/degree recognition benchmarks" },
      { time: "06:15", label: "How skilled legal migration grows Bangladesh's economy" },
    ],
    keyTakeaways: [
      "Skill + verified documents + language = lowest-cost legal route abroad.",
      "Verify every embassy rule directly from official government portals.",
    ],
    externalUrl: "https://facebook.com",
  },
];
