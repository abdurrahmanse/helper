import type { Locale } from "@/providers/locale-provider";

export const translations = {
  bn: {
    hero: {
      mentorBadge: "আবদুর রহমান • ম্যানপাওয়ার ও ক্যারিয়ার গাইড",
      tagline: "দক্ষ বাংলাদেশি ম্যানপাওয়ার • লিগ্যাল ও কম খরচে বিদেশ।",
      titlePrefix: "দালাল ছাড়াই",
      titleHighlight: "কম খরচে ও লিগ্যালভাবে",
      titleSuffix: "বিদেশে চাকরি।",
      description:
        "বাংলাদেশি দক্ষ ম্যানপাওয়ার তৈরি, বিদেশে জব খোঁজা, লিগ্যাল ডকুমেন্ট প্রসেস ও সরাসরি আবেদন—দেশের অর্থনীতিকে এগিয়ে নিতে।",
      ctaPrimary: "ভিডিও গাইড",
      ctaSecondary: "সার্ভিসসমূহ",
      metrics: [
        { value: "১০০%", label: "লিগ্যাল ও সরাসরি" },
        { value: "০৳", label: "দালাল বা এজেন্সি ফি" },
        { value: "১৭০K+", label: "ভিডিও ভিউ" },
      ],
      featuredBadge: "টিউটোরিয়াল • ১৮:৪২",
      featuredEyebrow: "সরাসরি আবেদন",
      featuredTitle: "দালাল ও এজেন্সি ছাড়াই লিগ্যালভাবে বিদেশে জব আবেদন",
      miniCard1Title: "দক্ষ ম্যানপাওয়ার",
      miniCard1Sub: "ATS সিভি ও প্রস্তুতি",
      miniCard2Title: "কম খরচে প্রসেস",
      miniCard2Sub: "লিগ্যাল ও সরাসরি",
    },
    videos: {
      eyebrow: "ভিডিও গাইড",
      title: "ইউটিউব ও ফেসবুক টিউটোরিয়াল",
      description: "সরাসরি আবেদন, সিভি ও ভিসার সহজ ভিডিও গাইড।",
      ytButton: "ইউটিউব",
      fbButton: "ফেসবুক",
      allVideos: "সব ভিডিও",
    },
    beforeAfter: {
      eyebrow: "সিভি পার্থক্য",
      title: "সাধারণ বায়োডাটা বনাম গ্লোবাল সিভি",
      description: "দেখুন কেন সিভি রিজেক্ট হয় এবং কীভাবে শর্টলিস্ট হয়।",
      beforeBtn: "আগে (৩৪%)",
      afterBtn: "পরে (৯৬%)",
      diagnosticTitle: "ATS স্কোর",
      atsLabel: "রিক্রুটার ম্যাচ",
      note: "আমাদের গাইডেন্সে ঠিক এভাবেই আন্তর্জাতিক সিভি সাজানো হয়।",
    },
    services: {
      eyebrow: "ম্যানপাওয়ার সাপোর্ট",
      title: "দালাল ছাড়াই বিদেশে যাওয়ার গাইড",
      description: "জব খোঁজা, সিভি ও লিগ্যাল কাগজপত্র—কম খরচে সঠিক পথ।",
      viewAll: "সব সার্ভিস",
      signatureTag: "প্রধান সার্ভিস",
      signatureTitle: "ইন্টারন্যাশনাল সিভি ও প্রোফাইল",
      signatureDesc: "ইউকে, ইউরোপ, কানাডা ও গালফ স্ট্যান্ডার্ড ATS সিভি।",
      signatureCta: "বিস্তারিত",
      cards: [
        {
          tag: "ডকুমেন্টস",
          title: "পাসপোর্ট ও সত্যায়ন",
          subtitle: "ই-পাসপোর্ট, PCC ও MOFA গাইড।",
        },
        {
          tag: "হেলথকেয়ার",
          title: "ডাক্তার ও নার্স",
          subtitle: "OET, DataFlow ও হাসপাতাল পোর্টাল।",
        },
        {
          tag: "টেক ও ইঞ্জিনিয়ারিং",
          title: "ইঞ্জিনিয়ার ও আইটি",
          subtitle: "EU Blue Card ও ডিগ্রি স্বীকৃতি।",
        },
        {
          tag: "সরাসরি আবেদন",
          title: "ওয়ার্ক ভিসা ও PR",
          subtitle: "অফিশিয়াল পোর্টালে নিজেই আবেদন।",
        },
      ],
    },
    portals: {
      eyebrow: "অফিশিয়াল পোর্টাল",
      title: "সরাসরি আবেদনের প্রধান পোর্টাল",
      description: "কোনো মধ্যস্থতাকারী নয়—সরাসরি অফিশিয়াল পোর্টালে আবেদন করুন।",
      badge: "১০০% অফিশিয়াল",
    },
    process: {
      eyebrow: "কাজের ধাপ",
      title: "৪টি সহজ ধাপ",
      description: "শুরু থেকে সরাসরি আবেদন পর্যন্ত।",
      steps: [
        { num: "০১", title: "প্রোফাইল অডিট", caption: "যোগ্যতা ও দেশ নির্বাচন।" },
        { num: "০২", title: "গ্লোবাল সিভি", caption: "ATS সিভি ও প্রোফাইল।" },
        { num: "০৩", title: "ডকুমেন্ট প্যাক", caption: "পাসপোর্ট ও সত্যায়ন।" },
        { num: "০৪", title: "সরাসরি আবেদন", caption: "অফিশিয়াল পোর্টালে সাবমিট।" },
      ],
    },
    destinations: {
      eyebrow: "দেশসমূহ",
      title: "প্রধান গন্তব্যসমূহ",
      description: "ওয়ার্ক ভিসা ও PR-এর স্পষ্ট গাইড।",
      viewAll: "সব দেশ",
      regions: [
        {
          region: "ইউরোপ ও যুক্তরাজ্য",
          title: "যুক্তরাজ্য, জার্মানি ও নেদারল্যান্ডস",
          summary: "NHS, Skilled Worker ও EU Blue Card।",
        },
        {
          region: "গালফ, কানাডা ও এশিয়া",
          title: "ইউএই, কানাডা, সৌদি ও জাপান",
          summary: "DHA, Express Entry ও Japan SSW।",
        },
      ],
    },
    about: {
      eyebrow: "আমার লক্ষ্য",
      title: "দক্ষ ম্যানপাওয়ার ও বাংলাদেশের অর্থনীতি উন্নয়ন",
      description: "দালাল বা এজেন্সি ছাড়াই লিগ্যালভাবে কম খরচে বিদেশে জব ও প্রসেস শেখাই।",
      quote: "“দক্ষ ম্যানপাওয়ার ও লিগ্যাল রেমিট্যান্সই বাংলাদেশের অর্থনীতির বড় শক্তি।”",
      disclaimer:
        "HELPER কোনো রিক্রুটিং এজেন্সি নয়। চাকরি বা ভিসার গ্যারান্টি দেওয়া হয় না।",
      readMore: "বিস্তারিত প্রোফাইল",
      pillars: [
        { title: "কম খরচে লিগ্যাল পথ", text: "দালাল বা এজেন্সির লাখ টাকা খরচ ছাড়াই সরাসরি আবেদন।" },
        { title: "দক্ষ ম্যানপাওয়ার তৈরি", text: "আন্তর্জাতিক সিভি, জব সার্চ ও ডকুমেন্ট প্রস্তুতি।" },
        { title: "দেশের অর্থনীতিতে অবদান", text: "বৈধ ও নিরাপদ রেমিট্যান্স বাড়াতে সহায়তা।" },
      ],
    },
    testimonials: {
      eyebrow: "অভিজ্ঞতা",
      title: "আবেদনকারীদের মতামত",
      description: "যাঁরা সরাসরি আবেদন করে এগিয়েছেন।",
    },
    faq: {
      eyebrow: "প্রশ্নোত্তর",
      title: "সাধারণ প্রশ্ন",
      description: "প্রয়োজনীয় উত্তর এক নজরে।",
      items: [
        {
          q: "HELPER কি রিক্রুটিং এজেন্সি? চাকরি বা ভিসার গ্যারান্টি আছে?",
          a: "না। এটি একটি স্বাধীন ক্যারিয়ার গাইডেন্স প্ল্যাটফর্ম—চাকরি বা ভিসার কোনো গ্যারান্টি দেওয়া হয় না।",
        },
        {
          q: "কারা গাইডেন্স নিতে পারবেন?",
          a: "ডাক্তার, নার্স, ইঞ্জিনিয়ার, আইটি ও যেকোনো দক্ষ পেশাজীবী।",
        },
        {
          q: "সরাসরি আবেদন কীভাবে কাজ করে?",
          a: "সিভি, ডকুমেন্ট এবং অফিশিয়াল পোর্টালে নিজে আবেদন করার সম্পূর্ণ গাইড দেওয়া হয়।",
        },
        {
          q: "ওয়ার্ক ভিসা ও PR সম্পর্কে তথ্য পাওয়া যাবে?",
          a: "হ্যাঁ—যুক্তরাজ্য, জার্মানি, কানাডা, ইউএই ও জাপানের ভিসা ও PR গাইড রয়েছে।",
        },
      ],
    },
    footer: {
      subtitle: "দক্ষ বাংলাদেশি ম্যানপাওয়ার • লিগ্যাল ও কম খরচে গ্লোবাল ক্যারিয়ার",
      copyright: "© ২০২৬ HELPER। বাংলাদেশি ম্যানপাওয়ার ও স্বাধীন ক্যারিয়ার গাইড।",
      cvTool: "সিভি স্টুডিও",
      docTool: "ডকুমেন্ট ট্র্যাকার",
      contactLabel: "যোগাযোগ",
    },
  },
  en: {
    hero: {
      mentorBadge: "Abdur Rahman • Manpower & Career Guide",
      tagline: "Skilled Bangladeshi Manpower • Legal & Low-Cost Abroad.",
      titlePrefix: "Go Abroad",
      titleHighlight: "Legally & Low-Cost",
      titleSuffix: "Without Brokers.",
      description:
        "Building skilled Bangladeshi manpower—guiding overseas job search, legal documents & direct applications to grow Bangladesh's economy.",
      ctaPrimary: "Video Guides",
      ctaSecondary: "Services",
      metrics: [
        { value: "100%", label: "Legal & Direct" },
        { value: "$0", label: "Broker Fees" },
        { value: "170K+", label: "Video Views" },
      ],
      featuredBadge: "Walkthrough • 18:42",
      featuredEyebrow: "Direct Apply",
      featuredTitle: "Find Overseas Jobs & Apply Legally Without Any Agency",
      miniCard1Title: "Skilled Manpower",
      miniCard1Sub: "Global CV & Prep",
      miniCard2Title: "Low-Cost Process",
      miniCard2Sub: "100% Legal Route",
    },
    videos: {
      eyebrow: "Video Hub",
      title: "YouTube & Facebook Guides",
      description: "Step-by-step videos on portals, CVs & visas.",
      ytButton: "YouTube",
      fbButton: "Facebook",
      allVideos: "All Videos",
    },
    beforeAfter: {
      eyebrow: "CV Proof",
      title: "Old Biodata vs. Global ATS CV",
      description: "See why CVs get rejected—and how ours get shortlisted.",
      beforeBtn: "Before (34%)",
      afterBtn: "After (96%)",
      diagnosticTitle: "ATS Score",
      atsLabel: "Recruiter Match",
      note: "Exact structure used in our YouTube & 1-on-1 CV guidance.",
    },
    services: {
      eyebrow: "Manpower Support",
      title: "Legal, Low-Cost Guidance",
      description: "Job search, CVs & legal documents—without middlemen.",
      viewAll: "All Services",
      signatureTag: "Core Service",
      signatureTitle: "International CV & Profile",
      signatureDesc: "ATS-ready CVs for UK, EU, Canada & Gulf employers.",
      signatureCta: "View Details",
      cards: [
        {
          tag: "Documents",
          title: "Passports & Attestation",
          subtitle: "e-Passport, PCC & MOFA checklists.",
        },
        {
          tag: "Healthcare",
          title: "Doctors & Nurses",
          subtitle: "OET, DataFlow & hospital portals.",
        },
        {
          tag: "Tech & Engineering",
          title: "Engineers & IT",
          subtitle: "EU Blue Card & degree recognition.",
        },
        {
          tag: "Direct Apply",
          title: "Work Visas & PR",
          subtitle: "Apply straight on official portals.",
        },
      ],
    },
    portals: {
      eyebrow: "Official Portals",
      title: "Apply Directly Where It Counts",
      description: "Skip middlemen—use verified global portals.",
      badge: "100% Official",
    },
    process: {
      eyebrow: "Process",
      title: "4 Simple Steps",
      description: "Clear, structured & transparent.",
      steps: [
        { num: "01", title: "Profile Audit", caption: "Match role & country." },
        { num: "02", title: "Global CV", caption: "ATS CV & profile setup." },
        { num: "03", title: "Documents", caption: "Passport & attestation." },
        { num: "04", title: "Direct Apply", caption: "Submit to employers." },
      ],
    },
    destinations: {
      eyebrow: "Destinations",
      title: "Key Global Corridors",
      description: "Work visas & PR clarity worldwide.",
      viewAll: "All Countries",
      regions: [
        {
          region: "Europe & UK",
          title: "UK, Germany & Netherlands",
          summary: "NHS, Skilled Worker & EU Blue Card.",
        },
        {
          region: "Gulf, Canada & APAC",
          title: "UAE, Canada, Saudi & Japan",
          summary: "DHA, Express Entry & Japan SSW.",
        },
      ],
    },
    about: {
      eyebrow: "Mission",
      title: "Skilled Manpower for Bangladesh's Economy",
      description: "Guiding legal, low-cost overseas jobs & processes without brokers.",
      quote: "“Skilled manpower & legal remittances power Bangladesh’s future.”",
      disclaimer:
        "HELPER is not a recruitment agency and never guarantees jobs or visas.",
      readMore: "Full Profile",
      pillars: [
        { title: "Legal & Low-Cost", text: "Apply directly without paying heavy broker fees." },
        { title: "Skilled Manpower", text: "Global CVs, job search & verified documents." },
        { title: "Economic Impact", text: "Strengthening Bangladesh through safe remittances." },
      ],
    },
    testimonials: {
      eyebrow: "Voices",
      title: "Applicant Stories",
      description: "Professionals applying directly worldwide.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Quick Answers",
      description: "Clear facts at a glance.",
      items: [
        {
          q: "Is HELPER an agency? Do you guarantee jobs or visas?",
          a: "No. HELPER is independent guidance only—we never guarantee jobs or visas.",
        },
        {
          q: "Who can use HELPER?",
          a: "Doctors, nurses, engineers, IT specialists & skilled professionals worldwide.",
        },
        {
          q: "How do direct applications work?",
          a: "We guide your CV, documents, and submissions straight on official portals.",
        },
        {
          q: "Do you cover work visas & PR?",
          a: "Yes—clear educational guides for UK, Germany, Canada, UAE & Japan.",
        },
      ],
    },
    footer: {
      subtitle: "Skilled Bangladeshi Manpower • Legal, Low-Cost Global Careers",
      copyright: "© 2026 HELPER. Bangladeshi Manpower & Independent Guidance.",
      cvTool: "CV Studio",
      docTool: "Document Tracker",
      contactLabel: "Contact",
    },
  },
} as const;

export function getCopy(locale: Locale) {
  return translations[locale];
}
