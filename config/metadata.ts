import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: "Abdur Rahman", url: siteConfig.url }],
  creator: "Abdur Rahman",
  category: "Career Guidance",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "HELPER",
    "Global Careers",
    "Overseas Jobs Guidance",
    "International ATS CV",
    "Direct Employer Application",
    "UK NHS Jobs Guide",
    "Germany Chancenkarte",
    "Work Visa Guidance",
    "PR Pathways",
    "Doctors Abroad",
    "Nurses Abroad",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#09110e" },
  ],
};
