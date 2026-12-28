import type { VideoGuide } from "@/modules/media/types";

export const creatorChannels = {
  youtube: {
    name: "HELPER — BD Manpower",
    handle: "@HELPERGlobalCareers",
    url: "https://youtube.com",
    focus: "Direct jobs & legal low-cost guides",
  },
  facebook: {
    name: "HELPER — BD Manpower",
    handle: "fb.com/HELPERGlobalCareers",
    url: "https://facebook.com",
    focus: "Daily reels & anti-broker tips",
  },
} as const;

export const videoGuides: VideoGuide[] = [
  {
    id: "uk-nhs-direct",
    title: "Apply Directly Abroad Without Brokers",
    platform: "youtube",
    category: "Direct Apply",
    duration: "18:42",
    viewsLabel: "42K",
    publishedLabel: "2w ago",
    thumbnail: "/images/country-uk-europe.webp",
    summary: "Find verified overseas jobs and apply directly at zero broker cost.",
    chapters: [
      { time: "00:00", label: "Why direct apply saves money" },
      { time: "04:15", label: "Official job portals" },
      { time: "09:30", label: "Submitting your ATS CV" },
      { time: "14:50", label: "Offer & visa verification" },
    ],
    keyTakeaways: [
      "Genuine foreign employers never charge interview fees.",
      "Keep your passport and portal login in your own hands.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "gulf-canada-docs",
    title: "e-Passport, PCC, MOFA & BMET Sequence",
    platform: "youtube",
    category: "Legal Process",
    duration: "15:18",
    viewsLabel: "31K",
    publishedLabel: "1m ago",
    thumbnail: "/images/cv-documents-desk.webp",
    summary: "Process legal Bangladeshi documents yourself at government fee.",
    chapters: [
      { time: "00:00", label: "NID & passport name match" },
      { time: "05:10", label: "Online PCC & MOFA steps" },
      { time: "10:05", label: "BMET smart card checklist" },
    ],
    keyTakeaways: [
      "Match spelling across NID, passport, and degrees first.",
      "Follow official steps yourself to save broker fees.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "ats-cv-mistakes",
    title: "Global ATS CV Rewrite (Before & After)",
    platform: "facebook",
    category: "CV & Profile",
    duration: "06:24",
    viewsLabel: "68K",
    publishedLabel: "1w ago",
    thumbnail: "/images/engineering-tech.webp",
    summary: "Turn local biodata into a recruiter-ready international ATS CV.",
    chapters: [
      { time: "00:00", label: "5 biodata red flags" },
      { time: "02:35", label: "Live ATS rewrite" },
      { time: "04:50", label: "Clean PDF export" },
    ],
    keyTakeaways: [
      "Remove father's name, religion & decorative tables.",
      "Lead with skills, licenses & measurable work.",
    ],
    externalUrl: "https://facebook.com",
  },
  {
    id: "germany-chancenkarte",
    title: "Legal Work Visa Guide for All Professions",
    platform: "facebook",
    category: "Manpower Guide",
    duration: "08:50",
    viewsLabel: "29K",
    publishedLabel: "3w ago",
    thumbnail: "/images/country-gulf-canada.webp",
    summary: "Low-cost legal visa pathways for Bangladeshi skilled manpower.",
    chapters: [
      { time: "00:00", label: "Choosing a legal visa path" },
      { time: "03:20", label: "Language & skill recognition" },
      { time: "06:15", label: "Safe remittances for Bangladesh" },
    ],
    keyTakeaways: [
      "Skill + clean docs + language = lowest-cost legal route.",
      "Always verify embassy rules on official websites.",
    ],
    externalUrl: "https://facebook.com",
  },
];
