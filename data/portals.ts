export interface OfficialPortalItem {
  name: string;
  region: string;
  regionBn: string;
  role: string;
  roleBn: string;
  url: string;
}

export const officialPortalsData: OfficialPortalItem[] = [
  {
    name: "NHS Jobs & Trac",
    region: "United Kingdom",
    regionBn: "যুক্তরাজ্য",
    role: "Doctors, Nurses & Allied Health",
    roleBn: "ডাক্তার, নার্স ও হেলথকেয়ার",
    url: "https://www.jobs.nhs.uk",
  },
  {
    name: "Make it in Germany",
    region: "Germany",
    regionBn: "জার্মানি",
    role: "Chancenkarte, Engineers, IT & Nurses",
    roleBn: "চান্সেনকার্টে, ইঞ্জিনিয়ার, আইটি ও নার্স",
    url: "https://www.make-it-in-germany.com",
  },
  {
    name: "IRCC Express Entry",
    region: "Canada",
    regionBn: "কানাডা",
    role: "Healthcare, STEM & Skilled PR",
    roleBn: "হেলথকেয়ার, আইটি ও স্কিলড PR",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
  },
  {
    name: "DHA Sheryan Portal",
    region: "Dubai, UAE",
    regionBn: "দুবাই, ইউএই",
    role: "Healthcare Licensing & Hospitals",
    roleBn: "হেলথকেয়ার লাইসেন্সিং ও হাসপাতাল",
    url: "https://www.dha.gov.ae",
  },
  {
    name: "EURES Job Portal",
    region: "European Union",
    regionBn: "ইউরোপীয় ইউনিয়ন",
    role: "Direct EU Employer Vacancies",
    roleBn: "ইউরোপের সরাসরি চাকরি",
    url: "https://eures.europa.eu",
  },
  {
    name: "SSW Japan Portal",
    region: "Japan",
    regionBn: "জাপান",
    role: "Specified Skilled Workers & Care",
    roleBn: "স্কিলড ওয়ার্কার ও কেয়ারগিভার",
    url: "https://www.ssw.go.jp",
  },
];
