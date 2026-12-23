export const servicesPageData = {
  banner: {
    eyebrow: "সার্ভিস",
    eyebrowBn: "সার্ভিস",
    title: "Legal, Low-Cost Guidance",
    titleBn: "কম খরচে লিগ্যাল গাইড",
    description: "Job search, CVs & legal documents.",
    descriptionBn: "জব খোঁজা, সিভি ও লিগ্যাল কাগজপত্র।",
    imageBadge: "100% Legal",
    imageBadgeBn: "১০০% লিগ্যাল",
  },
  categories: [
    { value: "all", label: "All", labelBn: "সব" },
    { value: "cv", label: "CV", labelBn: "সিভি" },
    { value: "documents", label: "Docs", labelBn: "ডকুমেন্ট" },
    { value: "credentialing", label: "Licensing", labelBn: "লাইসেন্স" },
    { value: "applications", label: "Direct Apply", labelBn: "আবেদন" },
  ] as const,
  cardCta: {
    en: "View",
    bn: "দেখুন",
  },
} as const;

export const professionsPageData = {
  banner: {
    eyebrow: "Professions",
    eyebrowBn: "সকল পেশা",
    title: "Skilled Bangladeshi Manpower",
    titleBn: "দক্ষ বাংলাদেশি ম্যানপাওয়ার",
    description: "Doctors, nurses, engineers, IT & trades.",
    descriptionBn: "ডাক্তার, নার্স, ইঞ্জিনিয়ার, আইটি ও কারিগরি।",
    imageBadge: "All Skills",
    imageBadgeBn: "সব পেশা",
  },
  sectors: [
    { value: "all", label: "All", labelBn: "সব পেশা" },
    { value: "healthcare", label: "Healthcare", labelBn: "ডাক্তার ও নার্স" },
    { value: "engineering", label: "Engineering", labelBn: "ইঞ্জিনিয়ার" },
    { value: "technology", label: "IT & Tech", labelBn: "আইটি" },
    { value: "hospitality", label: "Hospitality", labelBn: "হসপিটালিটি" },
    { value: "trades", label: "Trades", labelBn: "কারিগরি" },
  ] as const,
  labels: {
    worldwide: { en: "Global", bn: "বিশ্বব্যাপী" },
    months: { en: "mos", bn: "মাস" },
    askGuide: { en: "Guide", bn: "গাইড" },
    demand: {
      "Very High": { en: "Top Demand", bn: "সর্বোচ্চ চাহিদা" },
      High: { en: "In Demand", bn: "ভালো চাহিদা" },
      Growing: { en: "Growing", bn: "চাহিদা বাড়ছে" },
    },
  },
} as const;

export const destinationsPageData = {
  banner: {
    eyebrow: "Worldwide",
    eyebrowBn: "যেকোনো দেশ",
    title: "Any Country, Legal & Low-Cost",
    titleBn: "যেকোনো দেশে লিগ্যাল ও কম খরচে",
    description: "No fixed country limit — direct apply anywhere.",
    descriptionBn: "নির্দিষ্ট দেশ নয় — যেকোনো দেশের গাইড।",
    imageBadge: "190+ Countries",
    imageBadgeBn: "১৯০+ দেশ",
  },
  worldwideHero: {
    badge: { en: "Open Worldwide", bn: "যেকোনো দেশ" },
    title: {
      en: "Any Country, 4 Simple Steps",
      bn: "যেকোনো দেশ, ৪টি সহজ ধাপ",
    },
    subtitle: {
      en: "Pick your target country — I guide your CV, docs & direct apply.",
      bn: "পছন্দের দেশ জানান — সিভি, ডকুমেন্ট ও আবেদন দেখিয়ে দেব।",
    },
    ctaPrimary: { en: "Ask Your Country", bn: "দেশ জানান" },
    ctaSecondary: { en: "Videos", bn: "ভিডিও" },
    steps: [
      { id: "portals", icon: "globe", title: "Job Portals", titleBn: "জব পোর্টাল", tag: "Direct", tagBn: "সরাসরি" },
      { id: "cv", icon: "file-text", title: "Global CV", titleBn: "ATS সিভি", tag: "Ready", tagBn: "প্রস্তুত" },
      { id: "docs", icon: "stamp", title: "Legal Docs", titleBn: "ডকুমেন্টস", tag: "MOFA/BMET", tagBn: "লিগ্যাল" },
      { id: "visa", icon: "plane", title: "Visa Flow", titleBn: "ভিসা গাইড", tag: "Low-Cost", tagBn: "কম খরচ" },
    ],
  },
  galleryHeading: {
    badge: { en: "Examples", bn: "উদাহরণ" },
    title: { en: "Popular Regions & Any Country", bn: "জনপ্রিয় অঞ্চল ও যেকোনো দেশ" },
  },
  regions: [
    { value: "all", label: "All", labelBn: "সব" },
    { value: "Europe", label: "Europe", labelBn: "ইউরোপ" },
    { value: "Middle East", label: "Gulf", labelBn: "মধ্যপ্রাচ্য" },
    { value: "North America", label: "America", labelBn: "আমেরিকা" },
    { value: "Asia-Pacific", label: "Asia", labelBn: "এশিয়া" },
  ] as const,
  anyCountryCard: {
    badge: { en: "Any Country", bn: "যেকোনো দেশ" },
    title: { en: "Another Country?", bn: "অন্য কোনো দেশ?" },
    subtitle: {
      en: "Message your target country for direct job & document steps.",
      bn: "দেশের নাম লিখে মেসেজ দিন—আবেদন ও প্রসেস দেখিয়ে দেব।",
    },
    cta: { en: "Ask Guide", bn: "গাইড চান" },
    quickCountries: [
      { en: "Italy", bn: "ইতালি" },
      { en: "Australia", bn: "অস্ট্রেলিয়া" },
      { en: "USA", bn: "আমেরিকা" },
      { en: "Portugal", bn: "পর্তুগাল" },
      { en: "Poland", bn: "পোল্যান্ড" },
      { en: "Malaysia", bn: "মালয়েশিয়া" },
      { en: "South Korea", bn: "দক্ষিণ কোরিয়া" },
      { en: "Qatar", bn: "কাতার" },
      { en: "Singapore", bn: "সিঙ্গাপুর" },
      { en: "+ Any Country", bn: "+ যেকোনো দেশ" },
    ],
  },
  cardLabels: {
    weeks: { en: "wks", bn: "সপ্তাহ" },
    guideCta: { en: "Apply", bn: "আবেদন" },
  },
} as const;

export const videosPageData = {
  banner: {
    eyebrow: "Video Studio",
    eyebrowBn: "ভিডিও স্টুডিও",
    title: "Watch Simple Step-by-Step Guides",
    titleBn: "সহজ ভিডিও গাইড দেখুন",
    description: "Jobs, CVs, passports & legal visas.",
    descriptionBn: "জব খোঁজা, সিভি, পাসপোর্ট ও ভিসা।",
    imageBadge: "YouTube & FB",
    imageBadgeBn: "ইউটিউব ও ফেসবুক",
  },
  featuredBadge: { en: "Featured", bn: "ফিচার্ড" },
  watchNow: { en: "Watch", bn: "দেখুন" },
  filters: [
    { value: "all", label: "All", labelBn: "সব" },
    { value: "youtube", label: "YouTube", labelBn: "ইউটিউব" },
    { value: "facebook", label: "Facebook", labelBn: "ফেসবুক" },
  ] as const,
  channelCta: {
    youtube: { en: "YouTube", bn: "ইউটিউব" },
    facebook: { en: "Facebook", bn: "ফেসবুক" },
  },
} as const;
