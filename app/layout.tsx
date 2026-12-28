import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Anek_Bangla,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import { AppProviders } from "@/providers/app-providers";
import {
  SiteHeader,
  SiteFooter,
  WhatsAppFloat,
  BackToTop,
} from "@/components/layout";
import { JsonLd } from "@/components/shared/json-ld";
import { AnalyticsSlot } from "@/components/shared/analytics-slot";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const anekBangla = Anek_Bangla({
  variable: "--font-bengali-display",
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#09110e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${dmSans.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${notoBengali.variable} ${anekBangla.variable} antialiased`}
    >
      <body className="relative min-h-screen flex flex-col bg-background text-foreground">
        <JsonLd />
        <AnalyticsSlot />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <AppProviders>
          <SiteHeader />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
          <BackToTop />
          <WhatsAppFloat />
        </AppProviders>
      </body>
    </html>
  );
}
