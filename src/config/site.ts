export const siteConfig = {
  name: "HELPER",
  tagline: "Your Guide to Global Careers.",
  description:
    "HELPER is an independent global career guidance and application support platform helping professionals prepare international CVs, build profiles, apply directly to overseas employers, and navigate work visas and PR pathways without unnecessary intermediaries.",
  url: "https://helper-careers.example.com",
  email: "guidance@helper-careers.example.com",
  phone: "+880 1700-000000",
  address: "Banani Road 11, Dhaka 1213, Bangladesh (Serving Worldwide)",
  officeHours: "Sat – Thu, 9:30 AM – 6:30 PM BST",
  disclaimer:
    "HELPER is an independent career guidance and application support platform, not a recruitment agency or government authority. We do not promise or guarantee job offers, visas, or permanent residency.",
  social: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
