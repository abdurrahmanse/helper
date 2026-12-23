export const servicesPageData = {
  banner: {
    eyebrow: "Visual Service Guide",
    eyebrowBn: "সার্ভিস ও গাইডেন্স",
    title: "Everything You Need to Apply Abroad",
    titleBn: "বিদেশে আবেদনের সম্পূর্ণ গাইডলাইন",
    description:
      "CVs, passports, document attestation, licensing, and direct applications — step by step, without middlemen.",
    descriptionBn:
      "সিভি, পাসপোর্ট, ডকুমেন্ট সত্যায়ন, লাইসেন্সিং ও সরাসরি আবেদন — ধাপে ধাপে, দালাল ছাড়াই।",
    imageBadge: "6 Visual Tracks",
    imageBadgeBn: "৬টি গাইডলাইন ট্র্যাক",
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
    eyebrow: "Global Professions",
    eyebrowBn: "সকল পেশার গাইড",
    title: "Choose Your Profession, See the Roadmap",
    titleBn: "আপনার পেশা বেছে নিন, পথ বুঝুন",
    description:
      "Visual career tracks for doctors, nurses, engineers, IT specialists, hospitality staff, and skilled trades worldwide.",
    descriptionBn:
      "ডাক্তার, নার্স, ইঞ্জিনিয়ার, আইটি, হসপিটালিটি ও দক্ষ কারিগরি পেশার ভিজ্যুয়াল গাইড।",
    imageBadge: "All Professions",
    imageBadgeBn: "সকল পেশা",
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
    eyebrow: "Open Worldwide Guidance",
    eyebrowBn: "যেকোনো দেশ • বিশ্বব্যাপী গাইড",
    title: "Any Country, Anywhere — I Guide Your Application",
    titleBn: "নির্দিষ্ট কোনো দেশ নয় — পৃথিবীর যেকোনো দেশের গাইড",
    description:
      "No fixed country limits. Wherever you want to apply, I show you how to prepare documents and apply directly.",
    descriptionBn:
      "কোনো নির্দিষ্ট দেশে সীমাবদ্ধ নয়। আপনি যে দেশেই যেতে চান, আবেদন ও কাগজপত্র প্রসেসিং-এর সম্পূর্ণ পথ দেখাব।",
    imageBadge: "Worldwide • Any Country",
    imageBadgeBn: "বিশ্বব্যাপী • যেকোনো দেশ",
  },
  worldwideHero: {
    badge: { en: "No Country Limit", bn: "যেকোনো দেশের জন্য" },
    title: {
      en: "Any Destination on Earth, One Clear Process",
      bn: "পৃথিবীর যেকোনো গন্তব্যে যাওয়ার সহজ ও স্বচ্ছ প্রক্রিয়া",
    },
    subtitle: {
      en: "From Europe, Middle East, North America to Asia-Pacific — tell me your target country and I will show the official application & document workflow.",
      bn: "ইউরোপ, মধ্যপ্রাচ্য, আমেরিকা বা এশিয়া — আপনি যে দেশ থেকেই বা যে দেশেই আবেদন করতে চান, অফিশিয়াল আবেদন ও ডকুমেন্ট প্রসেস দেখিয়ে দেব।",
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
      en: "Italy, Australia, USA, Portugal, Poland, Malaysia, South Korea, or anywhere else — message me for official application & document guidance.",
      bn: "ইতালি, অস্ট্রেলিয়া, আমেরিকা, পর্তুগাল, পোল্যান্ড, মালয়েশিয়া বা অন্য যেকোনো দেশ — আবেদন ও ডকুমেন্ট গাইডের জন্য মেসেজ দিন।",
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
    description:
      "Visual walkthroughs on direct job portals, ATS CVs, passport & document processing, and work visas.",
    descriptionBn:
      "সরাসরি আবেদন, ATS সিভি, পাসপোর্ট-ডকুমেন্ট প্রসেসিং ও ওয়ার্ক ভিসা নিয়ে সহজ ভিডিও গাইড।",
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
