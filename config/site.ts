export const siteConfig = {
  name: "HELPER",
  tagline: "Legal, Low-Cost Global Careers.",
  taglineBn: "দালাল ছাড়াই লিগ্যাল ও কম খরচে বিদেশ।",
  description:
    "Legal, low-cost overseas job & document guidance for Bangladeshi manpower—without brokers.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://helperglobal.org",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "learn.abdurrahman@gmail.com",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801705952160",
  phone: "+880 1705-952160 (WhatsApp)",
  address: "Bangladesh → Worldwide (Online)",
  officeHours: "Sat – Thu, 10:00 – 20:00",
  disclaimer:
    "Independent career guidance only—not an agency. No job or visa guarantees.",
  social: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
