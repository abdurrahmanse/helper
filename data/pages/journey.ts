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
    subtitleBn: "শুরু থেকে সব এক নজরে",
    tone: "primary",
  },
  about: {
    href: APP_ROUTES.about,
    title: "About Abdur Rahman",
    titleBn: "আবদুর রহমান সম্পর্কে",
    subtitle: "Mission & Bangladesh focus",
    subtitleBn: "আমি কে আর কেন আপনাদের জন্য কাজ করি",
    tone: "teal",
  },
  services: {
    href: APP_ROUTES.services,
    title: "Services & Cost Guide",
    titleBn: "সেবা ও খরচের হিসাব",
    subtitle: "6 legal tracks + savings",
    subtitleBn: "দালাল ছাড়াই কীভাবে সাহায্য করি ও টাকা বাঁচাবেন",
    tone: "primary",
  },
  professions: {
    href: APP_ROUTES.professions,
    title: "Profession Pathways",
    titleBn: "পেশা অনুযায়ী গাইড",
    subtitle: "Doctors, engineers & trades",
    subtitleBn: "ডাক্তার, ইঞ্জিনিয়ার ও দক্ষ কর্মী",
    tone: "accent",
  },
  destinations: {
    href: APP_ROUTES.destinations,
    title: "Global Destinations",
    titleBn: "যেকোনো দেশের গাইড",
    subtitle: "Open for any country",
    subtitleBn: "পছন্দের দেশে বৈধভাবে যাওয়ার পথ",
    tone: "teal",
  },
  videos: {
    href: APP_ROUTES.videos,
    title: "Free Video Guides",
    titleBn: "ফ্রি ভিডিও গাইড",
    subtitle: "YouTube & Facebook lessons",
    subtitleBn: "সহজ বাংলায় ধাপে ধাপে ভিডিও",
    tone: "accent",
  },
  documents: {
    href: APP_ROUTES.documents,
    title: "Document & Scam Check",
    titleBn: "কাগজপত্র ও প্রতারণা যাচাই",
    subtitle: "e-Passport, BMET & red flags",
    subtitleBn: "পাসপোর্ট, BMET আর ভুয়া অফার চেনার উপায়",
    tone: "gold",
  },
  cvGuide: {
    href: APP_ROUTES.cvGuide,
    title: "International CV Studio",
    titleBn: "ইন্টারন্যাশনাল সিভি গাইড",
    subtitle: "ATS score & layout builder",
    subtitleBn: "বিদেশি মানের সিভি সাজিয়ে নিন",
    tone: "violet",
  },
  assessment: {
    href: APP_ROUTES.assessment,
    title: "Free Readiness Check",
    titleBn: "নিজের প্রস্তুতি যাচাই",
    subtitle: "Personalized legal roadmap",
    subtitleBn: "আপনার জন্য সঠিক পথ জানুন",
    tone: "primary",
  },
  contact: {
    href: APP_ROUTES.contact,
    title: "Direct Contact Desk",
    titleBn: "সরাসরি যোগাযোগ",
    subtitle: "WhatsApp, email & inquiry",
    subtitleBn: "হোয়াটসঅ্যাপ বা মেসেজে কথা বলুন",
    tone: "teal",
  },
  legal: {
    href: APP_ROUTES.legal,
    title: "Transparency & Privacy",
    titleBn: "স্বচ্ছতা ও নীতিমালা",
    subtitle: "Zero broker fee promise",
    subtitleBn: "দালালমুক্ত ও নিরাপদ কাজের অঙ্গীকার",
    tone: "gold",
  },
};
