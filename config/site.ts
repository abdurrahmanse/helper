export const siteConfig = {
  name: "HELPER",
  tagline: "Your Guide to Global Careers.",
  taglineBn: "বিশ্বজুড়ে ক্যারিয়ার গড়ার আপনার বিশ্বস্ত গাইড।",
  description:
    "HELPER is an independent global career guidance platform and YouTube/Facebook educational channel helping doctors, nurses, engineers, IT specialists, and skilled professionals prepare international CVs, organize documents, and apply directly to global employers.",
  url: "https://helperglobal.org",
  email: "learn.abdurrahman@gmail.com",
  whatsappNumber: "8801705952160",
  phone: "+880 1705-952160 (WhatsApp)",
  address: "Global Online Guidance Desk • Serving Applicants Worldwide",
  officeHours: "Sat – Thu, 10:00 – 20:00 (GMT+6 / Worldwide Online)",
  disclaimer:
    "HELPER is an independent global career guidance platform and educational creator channel, not a recruitment agency or government authority. We never promise or guarantee job offers, visas, or permanent residency.",
  social: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
