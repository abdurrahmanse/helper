export const siteConfig = {
  name: "ProbashPath",
  tagline: "Your Trusted Bridge from Bangladesh to Global Careers",
  description:
    "End-to-end overseas career facilitation for Bangladeshi doctors, nurses, engineers, IT specialists, and skilled professionals. CV preparation, passport & documentation handling, attestation, and application management.",
  url: "https://probashpath.example.com",
  email: "desk@probashpath.example.com",
  phone: "+880 1700-000000",
  address: "Banani Road 11, Dhaka 1213, Bangladesh",
  officeHours: "Sat – Thu, 9:30 AM – 6:30 PM BST",
  social: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
