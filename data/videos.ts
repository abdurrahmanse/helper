import type { VideoGuide } from "@/modules/media/types";

export const creatorChannels = {
  youtube: {
    name: "HELPER Global Careers",
    handle: "@HELPERGlobalCareers",
    url: "https://youtube.com",
    focus: "In-depth portal walkthroughs, visa breakdowns & live CV audits",
  },
  facebook: {
    name: "HELPER — Global Career Guide",
    handle: "fb.com/HELPERGlobalCareers",
    url: "https://facebook.com",
    focus: "Daily reels, visa updates, Q&A sessions & scam-awareness alerts",
  },
} as const;

export const videoGuides: VideoGuide[] = [
  {
    id: "uk-nhs-direct",
    title: "Apply Directly to UK NHS Jobs Without Any Agency (Full Trac Walkthrough)",
    platform: "youtube",
    category: "Healthcare",
    duration: "18:42",
    viewsLabel: "42K views",
    publishedLabel: "2 weeks ago",
    thumbnail: "/images/country-uk-europe.jpg",
    summary:
      "A complete screen-by-screen tutorial showing international doctors, nurses, and allied health staff how to register on NHS Jobs & Trac, tailor supporting information, and submit directly to UK hospital trusts.",
    chapters: [
      { time: "00:00", label: "Why direct NHS applications beat third-party brokers" },
      { time: "04:15", label: "Creating a clean NHS Trac profile & eligibility check" },
      { time: "09:30", label: "Writing the Supporting Information section to pass shortlisting" },
      { time: "14:50", label: "Certificate of Sponsorship (CoS) & Health and Care Visa overview" },
    ],
    keyTakeaways: [
      "Never pay an intermediary for an NHS job interview—NHS trusts never charge applicants.",
      "Mirror the Person Specification essential criteria line-by-line in Supporting Information.",
      "Prepare OET/IELTS and GMC/NMC registration milestones before applying.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "germany-chancenkarte",
    title: "Germany Opportunity Card (Chancenkarte) & EU Blue Card: Complete Reality Check",
    platform: "youtube",
    category: "Work Visa & PR",
    duration: "15:18",
    viewsLabel: "31K views",
    publishedLabel: "1 month ago",
    thumbnail: "/images/engineering-tech.jpg",
    summary:
      "Breaking down Germany's 6-point Chancenkarte system, ZAB/Anabin degree recognition, blocked account requirements, and how engineers, IT specialists, and nurses transition to full residency.",
    chapters: [
      { time: "00:00", label: "Chancenkarte vs. EU Blue Card — which fits you?" },
      { time: "05:10", label: "Checking your university on Anabin (H+ status)" },
      { time: "10:05", label: "Europass CV & German employer expectations" },
    ],
    keyTakeaways: [
      "Verify your university and degree on the official Anabin database before booking an embassy slot.",
      "IT & Engineering professionals with a binding offer may qualify directly for the EU Blue Card.",
    ],
    externalUrl: "https://youtube.com",
  },
  {
    id: "ats-cv-mistakes",
    title: "Why 80% of International CVs Get Rejected in 10 Seconds (Live Before & After)",
    platform: "facebook",
    category: "CV & Profile",
    duration: "06:24",
    viewsLabel: "68K views",
    publishedLabel: "1 week ago",
    thumbnail: "/images/cv-documents-desk.jpg",
    summary:
      "A fast-paced Facebook breakdown fixing the most common mistakes in international job applications: removing outdated biodata fields, fixing ATS formatting, and quantifying real work impact.",
    chapters: [
      { time: "00:00", label: "5 red flags recruiters immediately reject in Europe & UK" },
      { time: "02:35", label: "Before vs. After live rewrite of a real applicant header" },
      { time: "04:50", label: "How to export an ATS-safe PDF with selectable text" },
    ],
    keyTakeaways: [
      "Remove father's name, religion, marital status, and decorative multi-column tables.",
      "Lead with your professional registration, target visa eligibility, and measurable outcomes.",
    ],
    externalUrl: "https://facebook.com",
  },
  {
    id: "gulf-canada-docs",
    title: "Passport, Police Clearance, Attestation & DataFlow: Exact Sequence Explained",
    platform: "facebook",
    category: "Direct Apply",
    duration: "08:50",
    viewsLabel: "29K views",
    publishedLabel: "3 weeks ago",
    thumbnail: "/images/country-gulf-canada.jpg",
    summary:
      "Avoid months of embassy delays by following the exact document verification sequence—from name-alignment across passport & degrees to MOFA legalization, DataFlow PSV, and WES ECA.",
    chapters: [
      { time: "00:00", label: "The #1 spelling mismatch mistake that delays visas" },
      { time: "03:20", label: "Education board, Ministry & Embassy attestation sequence" },
      { time: "06:15", label: "Timing Police Clearance & Good Standing certificates correctly" },
    ],
    keyTakeaways: [
      "Ensure exact name and date-of-birth consistency across passport, NID, and transcripts first.",
      "Time Police Clearance and Good Standing letters close to filing so they do not expire.",
    ],
    externalUrl: "https://facebook.com",
  },
];
