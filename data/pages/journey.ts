import { APP_ROUTES } from "../../constants/routes.ts";

export type JourneyPageKey =
  | "home"
  | "about"
  | "services"
  | "professions"
  | "destinations"
  | "videos"
  | "documents"
  | "cvGuide"
  | "assessment"
  | "contact"
  | "legal";

export const siteJourneyPages: Record<
  JourneyPageKey,
  {
    href: string;
    title: string;
    titleBn: string;
    subtitle: string;
    subtitleBn: string;
    tone: "primary" | "accent" | "teal" | "gold" | "violet";
  }
> = {
  home: {
    href: APP_ROUTES.home,
    title: "Home",
    titleBn: "হোম পেজ",
    subtitle: "Overview & highlights",
    subtitleBn: "মূল পরিচিতি ও সারসংক্ষেপ",
    tone: "primary",
  },
  about: {
    href: APP_ROUTES.about,
    title: "About Abdur Rahman",
    titleBn: "আবদুর রহমান পরিচিতি",
    subtitle: "Mission & Bangladesh focus",
    subtitleBn: "লক্ষ্য ও ম্যানপাওয়ার ভিশন",
    tone: "teal",
  },
  services: {
    href: APP_ROUTES.services,
    title: "Services & Cost Guide",
    titleBn: "সার্ভিস ও খরচ গাইড",
    subtitle: "6 legal tracks + savings",
    subtitleBn: "৬টি লিগ্যাল সার্ভিস ও সাশ্রয়",
    tone: "primary",
  },
  professions: {
    href: APP_ROUTES.professions,
    title: "Profession Pathways",
    titleBn: "পেশাভিত্তিক রোডম্যাপ",
    subtitle: "Doctors, engineers & trades",
    subtitleBn: "ডাক্তার, ইঞ্জিনিয়ার ও দক্ষ কর্মী",
    tone: "accent",
  },
  destinations: {
    href: APP_ROUTES.destinations,
    title: "Global Destinations",
    titleBn: "বিশ্বব্যাপী দেশসমূহ",
    subtitle: "Open for any country",
    subtitleBn: "যেকোনো দেশের লিগ্যাল গাইড",
    tone: "teal",
  },
  videos: {
    href: APP_ROUTES.videos,
    title: "Free Video Guides",
    titleBn: "ফ্রি ভিডিও টিউটোরিয়াল",
    subtitle: "YouTube & Facebook lessons",
    subtitleBn: "ইউটিউব ও ফেসবুক গাইড",
    tone: "accent",
  },
  documents: {
    href: APP_ROUTES.documents,
    title: "Document & Scam Check",
    titleBn: "ডকুমেন্ট ও প্রতারণা চেকার",
    subtitle: "e-Passport, BMET & red flags",
    subtitleBn: "পাসপোর্ট, BMET ও সতর্কতা",
    tone: "gold",
  },
  cvGuide: {
    href: APP_ROUTES.cvGuide,
    title: "International CV Studio",
    titleBn: "ইন্টারন্যাশনাল সিভি স্টুডিও",
    subtitle: "ATS score & layout builder",
    subtitleBn: "ATS স্কোর ও ফরম্যাট গাইড",
    tone: "violet",
  },
  assessment: {
    href: APP_ROUTES.assessment,
    title: "Free Readiness Check",
    titleBn: "ফ্রি প্রোফাইল যাচাই",
    subtitle: "Personalized legal roadmap",
    subtitleBn: "নিজের উপযুক্ত রোডম্যাপ নিন",
    tone: "primary",
  },
  contact: {
    href: APP_ROUTES.contact,
    title: "Direct Contact Desk",
    titleBn: "সরাসরি যোগাযোগ",
    subtitle: "WhatsApp, email & inquiry",
    subtitleBn: "হোয়াটসঅ্যাপ ও সরাসরি মেসেজ",
    tone: "teal",
  },
  legal: {
    href: APP_ROUTES.legal,
    title: "Transparency & Privacy",
    titleBn: "নীতিমালা ও স্বচ্ছতা",
    subtitle: "Zero broker fee promise",
    subtitleBn: "দালালমুক্ত ও নিরাপদ নীতিমালা",
    tone: "gold",
  },
};
