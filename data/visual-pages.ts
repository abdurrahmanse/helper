export const servicesPageData = {
  banner: {
    eyebrow: "Manpower & Application Support",
    eyebrowBn: "ম্যানপাওয়ার ও আবেদন সাপোর্ট",
    title: "Go Abroad Legally & Low-Cost — Step by Step",
    titleBn: "দালাল ছাড়াই কম খরচে বিদেশে যাওয়ার সম্পূর্ণ গাইড",
    description: "Job search, ATS CVs, legal documents & direct applications.",
    descriptionBn: "বিদেশে জব খোঁজা, সিভি, লিগ্যাল কাগজপত্র ও সরাসরি আবেদন।",
    imageBadge: "100% Legal & Direct",
    imageBadgeBn: "১০০% লিগ্যাল ও সরাসরি",
  },
  categories: [
    { value: "all", label: "All", labelBn: "সবগুলো" },
    { value: "cv", label: "CV & Profile", labelBn: "সিভি ও প্রোফাইল" },
    { value: "documents", label: "Documents", labelBn: "পাসপোর্ট ও সত্যায়ন" },
    { value: "credentialing", label: "Licensing", labelBn: "লাইসেন্সিং" },
    { value: "applications", label: "Direct Apply", labelBn: "সরাসরি আবেদন" },
  ] as const,
  cardCta: {
    en: "Open Guide",
    bn: "গাইড দেখুন",
  },
} as const;

export const professionsPageData = {
  banner: {
    eyebrow: "Skilled Bangladeshi Manpower",
    eyebrowBn: "দক্ষ বাংলাদেশি ম্যানপাওয়ার",
    title: "Build Skilled Manpower Across Every Profession",
    titleBn: "সব পেশায় দক্ষ ম্যানপাওয়ার ও গ্লোবাল ক্যারিয়ার",
    description: "Doctors, nurses, engineers, IT, hospitality & skilled trades.",
    descriptionBn: "ডাক্তার, নার্স, ইঞ্জিনিয়ার, আইটি ও দক্ষ কারিগরি পেশা।",
    imageBadge: "Skilled Manpower",
    imageBadgeBn: "দক্ষ ম্যানপাওয়ার",
  },
  sectors: [
    { value: "all", label: "All Professions", labelBn: "সব পেশা" },
    { value: "healthcare", label: "Doctors & Nurses", labelBn: "ডাক্তার ও নার্স" },
    { value: "engineering", label: "Engineering", labelBn: "ইঞ্জিনিয়ারিং" },
    { value: "technology", label: "IT & Software", labelBn: "আইটি ও টেক" },
    { value: "hospitality", label: "Hospitality", labelBn: "হসপিটালিটি" },
    { value: "trades", label: "Skilled Trades", labelBn: "কারিগরি পেশা" },
  ] as const,
  labels: {
    worldwide: { en: "Worldwide", bn: "বিশ্বব্যাপী" },
    months: { en: "mos", bn: "মাস" },
    askGuide: { en: "Get Guide", bn: "গাইডেন্স নিন" },
    demand: {
      "Very High": { en: "High Demand", bn: "সর্বোচ্চ চাহিদা" },
      High: { en: "In Demand", bn: "ভালো চাহিদা" },
      Growing: { en: "Growing", bn: "ক্রমবর্ধমান" },
    },
  },
} as const;

export const destinationsPageData = {
  banner: {
    eyebrow: "Bangladesh → Any Country",
    eyebrowBn: "বাংলাদেশ → পৃথিবীর যেকোনো দেশ",
    title: "Any Country Worldwide — Legal & Low-Cost Process",
    titleBn: "যেকোনো দেশে লিগ্যালভাবে ও কম খরচে আবেদন গাইড",
    description: "No fixed country limit — direct jobs & legal documents anywhere.",
    descriptionBn: "নির্দিষ্ট দেশ নয় — যেকোনো দেশের জব ও লিগ্যাল প্রসেস।",
    imageBadge: "Worldwide • Legal",
    imageBadgeBn: "বিশ্বব্যাপী • লিগ্যাল",
  },
  worldwideHero: {
    badge: { en: "No Country Limit", bn: "যেকোনো দেশের জন্য" },
    title: {
      en: "Any Destination on Earth, One Clear Process",
      bn: "পৃথিবীর যেকোনো গন্তব্যে যাওয়ার সহজ ও স্বচ্ছ প্রক্রিয়া",
    },
    subtitle: {
      en: "Tell me your target country — I guide your CV, documents & direct application.",
      bn: "আপনার পছন্দের দেশ জানান — সিভি, কাগজপত্র ও সরাসরি আবেদন দেখিয়ে দেব।",
    },
    ctaPrimary: { en: "Ask About Your Country", bn: "আপনার পছন্দের দেশ জানান" },
    ctaSecondary: { en: "Watch Video Guides", bn: "ভিডিও গাইড দেখুন" },
    steps: [
      {
        id: "portals",
        icon: "globe",
        title: "Official Portals",
        titleBn: "অফিশিয়াল পোর্টাল",
        tag: "Direct Apply",
        tagBn: "সরাসরি আবেদন",
      },
      {
        id: "cv",
        icon: "file-text",
        title: "Country-Ready CV",
        titleBn: "দেশভিত্তিক সিভি",
        tag: "ATS Format",
        tagBn: "ATS ফরম্যাট",
      },
      {
        id: "docs",
        icon: "stamp",
        title: "Passport & Attestation",
        titleBn: "পাসপোর্ট ও সত্যায়ন",
        tag: "Verified Docs",
        tagBn: "সঠিক কাগজপত্র",
      },
      {
        id: "visa",
        icon: "plane",
        title: "Embassy & Visa Flow",
        titleBn: "এম্বাসি ও ভিসা গাইড",
        tag: "Step by Step",
        tagBn: "ধাপে ধাপে",
      },
    ],
  },
  galleryHeading: {
    badge: { en: "Popular Examples", bn: "জনপ্রিয় কিছু উদাহরণ" },
    title: {
      en: "Explore Sample Regions & Any Other Country",
      bn: "জনপ্রিয় কিছু গন্তব্য এবং আপনার পছন্দের যেকোনো দেশ",
    },
  },
  regions: [
    { value: "all", label: "All Regions", labelBn: "সব অঞ্চল" },
    { value: "Europe", label: "Europe", labelBn: "ইউরোপ" },
    { value: "Middle East", label: "Middle East", labelBn: "মধ্যপ্রাচ্য" },
    { value: "North America", label: "North America", labelBn: "উত্তর আমেরিকা" },
    { value: "Asia-Pacific", label: "Asia-Pacific", labelBn: "এশিয়া-প্যাসিফিক" },
  ] as const,
  anyCountryCard: {
    badge: { en: "Open Worldwide", bn: "যেকোনো দেশ" },
    title: { en: "Targeting Another Country?", bn: "অন্য কোনো দেশে যেতে চান?" },
    subtitle: {
      en: "Any country in the world — message me for application & document steps.",
      bn: "পৃথিবীর যেকোনো দেশ — আবেদন ও ডকুমেন্ট প্রসেসিং-এর জন্য মেসেজ দিন।",
    },
    cta: { en: "Request Country Guide", bn: "দেশের গাইড চান" },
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
      { en: "+ Any Other Country", bn: "+ অন্য যেকোনো দেশ" },
    ],
  },
  cardLabels: {
    weeks: { en: "wks", bn: "সপ্তাহ" },
    guideCta: { en: "How to Apply", bn: "আবেদন পদ্ধতি" },
  },
} as const;

export const videosPageData = {
  banner: {
    eyebrow: "Creator Video Studio",
    eyebrowBn: "ভিডিও স্টুডিও • ইউটিউব ও ফেসবুক",
    title: "Watch Real Screen-by-Screen Guides",
    titleBn: "বাস্তব ভিডিও টিউটোরিয়াল দেখুন",
    description: "Short video guides on jobs, CVs, passports & visas.",
    descriptionBn: "বিদেশে চাকরি, সিভি, পাসপোর্ট ও ভিসার সহজ ভিডিও গাইড।",
    imageBadge: "YouTube & Facebook",
    imageBadgeBn: "ইউটিউব ও ফেসবুক",
  },
  featuredBadge: {
    en: "Featured Walkthrough",
    bn: "ফিচার্ড ভিডিও গাইড",
  },
  watchNow: {
    en: "Play Breakdown",
    bn: "ভিডিও দেখুন",
  },
  filters: [
    { value: "all", label: "All Videos", labelBn: "সব ভিডিও" },
    { value: "youtube", label: "YouTube", labelBn: "ইউটিউব" },
    { value: "facebook", label: "Facebook", labelBn: "ফেসবুক" },
  ] as const,
  channelCta: {
    youtube: { en: "YouTube Channel", bn: "ইউটিউব চ্যানেল" },
    facebook: { en: "Facebook Page", bn: "ফেসবুক পেজ" },
  },
} as const;
