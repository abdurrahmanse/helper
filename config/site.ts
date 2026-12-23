export const siteConfig = {
  name: "HELPER",
  tagline: "Legal, Low-Cost Global Careers.",
  taglineBn: "দালাল ছাড়াই লিগ্যাল ও কম খরচে বিদেশ।",
  description:
    "Legal, low-cost overseas job & document guidance for Bangladeshi manpower—without brokers.",
  url: "https://helperglobal.org",
  email: "learn.abdurrahman@gmail.com",
  whatsappNumber: "8801705952160",
  phone: "+880 1705-952160 (WhatsApp)",
  address: "Bangladesh → Worldwide (Online)",
  officeHours: "Sat – Thu, 10:00 – 20:00",
  disclaimer:
    "Independent career guidance only—not an agency. No job or visa guarantees.",
  social: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
