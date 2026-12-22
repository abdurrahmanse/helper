export const marqueeData = {
  bn: [
    "যুক্তরাজ্য • NHS ও স্কিলড ওয়ার্কার",
    "জার্মানি • চান্সেনকার্টে ও EU ব্লু কার্ড",
    "ইউএই • DHA ও হাসপাতাল ক্যারিয়ার",
    "সৌদি আরব • SCFHS ও ইঞ্জিনিয়ারিং",
    "কানাডা • এক্সপ্রেস এন্ট্রি ও PR",
    "জাপান • SSW ও টেকনোলজি",
    "ডাক্তার • নার্স • ইঞ্জিনিয়ার • আইটি • দক্ষ পেশা",
  ],
  en: [
    "United Kingdom • NHS & Skilled Worker",
    "Germany • Chancenkarte & EU Blue Card",
    "UAE • DHA & Hospital Careers",
    "Saudi Arabia • SCFHS & Engineering",
    "Canada • Express Entry & PR",
    "Japan • SSW & Technology",
    "Doctors • Nurses • Engineers • IT • Skilled Trades",
  ],
} as const;

export const cvDiagnosticData = {
  after: {
    bn: [
      "শুরুতেই লাইসেন্স, পরীক্ষার স্কোর ও স্পনসরশিপ তথ্য।",
      "সিঙ্গেল-কলাম PDF—ATS সিস্টেমে ১০০% রিড হয়।",
      "সংখ্যাভিত্তিক কাজের অভিজ্ঞতা ও অর্জন।",
    ],
    en: [
      "Leads with licenses, exam scores & visa status.",
      "Clean single-column PDF—100% ATS readable.",
      "Quantified clinical & technical achievements.",
    ],
  },
  before: {
    bn: [
      "স্ক্যান ছবি বা টেবিল ATS-এ রিড হয় না।",
      "ধর্ম, পিতার নাম বা অপ্রয়োজনীয় বায়োডাটা তথ্য।",
      "কাজের কোনো সংখ্যাভিত্তিক ফলাফল নেই।",
    ],
    en: [
      "Scanned image or tables fail ATS parsers.",
      "Irrelevant personal biodata fields.",
      "Vague duties with no measurable metrics.",
    ],
  },
} as const;
