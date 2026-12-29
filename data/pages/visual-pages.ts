export const servicesPageData = {
  banner: {
    eyebrow: "Services",
    eyebrowBn: "যেভাবে সাহায্য করি",
    title: "Legal, Low-Cost Guidance",
    titleBn: "দালাল ছাড়াই কম খরচে বৈধভাবে বিদেশে যাওয়ার গাইড",
    description: "Job search, CVs & legal documents.",
    descriptionBn: "চাকরি খোঁজা, সিভি বানানো আর সরকারি কাগজপত্রের পুরো কাজটা সহজ করে বুঝিয়ে দিই।",
    imageBadge: "100% Legal",
    imageBadgeBn: "১০০% বৈধ পথ",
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
    eyebrowBn: "পেশা অনুযায়ী গাইড",
    title: "Skilled Bangladeshi Manpower",
    titleBn: "আপনার পেশা অনুযায়ী বিদেশে যাওয়ার পথ",
    description: "Doctors, nurses, engineers, IT & trades.",
    descriptionBn: "ডাক্তার, নার্স, ইঞ্জিনিয়ার, আইটি কিংবা দক্ষ কারিগরি—সবার জন্যই বৈধ পথ আছে।",
    imageBadge: "All Skills",
    imageBadgeBn: "সব পেশার জন্য",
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
    titleBn: "যেকোনো দেশে কম খরচে ও বৈধভাবে যান",
    description: "No fixed country limit — direct apply anywhere.",
    descriptionBn: "কোনো নির্দিষ্ট দেশের বাঁধাধরা নেই—আপনি যে দেশে যেতে চান, তারই গাইড পাবেন।",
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
      bn: "আপনি কোন দেশে যেতে চান শুধু জানান—সিভি, কাগজপত্র আর নিজে আবেদনের পুরো রাস্তা দেখিয়ে দেব।",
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
    titleBn: "সহজ বাংলায় হাতে-কলমে ভিডিও গাইড",
    description: "Jobs, CVs, passports & legal visas.",
    descriptionBn: "চাকরি খোঁজা, সিভি বানানো, পাসপোর্ট আর বৈধ ভিসার পুরো কাজটা ভিডিও দেখে নিজেই শিখুন।",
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

export const cvGuidePageData = {
  banner: {
    eyebrow: "CV Studio",
    eyebrowBn: "সিভি গাইড",
    title: "International ATS CV Studio",
    titleBn: "বিদেশি কোম্পানির উপযোগী সিভি সাজিয়ে নিন",
    description: "Order your CV sections & check your ATS score.",
    descriptionBn: "সিভির কোন অংশ আগে থাকবে আর আপনার সিভির স্কোর কত—নিজেই দেখে নিন।",
    imageSrc: "/images/visual-cv-passport.svg",
    imageAlt: "International ATS CV illustration",
    imageBadge: "Free Tool",
    imageBadgeBn: "সম্পূর্ণ ফ্রি",
  },
} as const;

export const documentsPageData = {
  banner: {
    eyebrow: "Legal Documents",
    eyebrowBn: "সরকারি কাগজপত্র",
    title: "Passport, BMET & Attestation Tracker",
    titleBn: "পাসপোর্ট, BMET ও সত্যায়নের চেকলিস্ট",
    description: "Track every legal document yourself—auto-saved.",
    descriptionBn: "আপনার কোন কোন কাগজ রেডি আছে আর কোনটা বাকি—নিজেই টিক দিয়ে রাখুন।",
    imageSrc: "/images/cv-documents-desk.webp",
    imageAlt: "Passport and legal document preparation desk",
    imageBadge: "10-Step Tracker",
    imageBadgeBn: "১০টি জরুরি কাগজ",
  },
} as const;

export const assessmentPageData = {
  banner: {
    eyebrow: "Readiness Check",
    eyebrowBn: "প্রস্তুতি যাচাই",
    title: "Check Your Global Readiness",
    titleBn: "বিদেশে যাওয়ার জন্য আপনি কতটা প্রস্তুত?",
    description: "Share your skill & country for a clear legal guide.",
    descriptionBn: "আপনার পেশা আর পছন্দের দেশ জানান—সঠিক বৈধ পথটা পরিষ্কার করে বলে দেব।",
    imageSrc: "/images/hero-global-routes.svg",
    imageAlt: "Global career roadmap visualization",
    imageBadge: "Free Check",
    imageBadgeBn: "ফ্রি যাচাই",
  },
} as const;

export const contactPageData = {
  banner: {
    eyebrow: "Contact",
    eyebrowBn: "যোগাযোগ",
    title: "Connect With the HELPER Desk",
    titleBn: "যেকোনো প্রশ্ন? সরাসরি কথা বলুন",
    description: "Questions on jobs, CVs or legal docs? Message directly.",
    descriptionBn: "চাকরি খোঁজা, সিভি বা কাগজপত্র নিয়ে কোনো প্রশ্ন থাকলে নিশ্চিন্তে মেসেজ দিন।",
    imageSrc: "/images/hero-global-routes.svg",
    imageAlt: "Global career routes visual",
    imageBadge: "Bangladesh Desk",
    imageBadgeBn: "বাংলাদেশ ডেস্ক",
  },
} as const;
