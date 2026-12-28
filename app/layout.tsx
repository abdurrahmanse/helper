import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Rajdhani,
  JetBrains_Mono,
  Hind_Siliguri,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import { AppProviders } from "@/providers/app-providers";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { WhatsAppFloat } from "@/components/layout/floating/whatsapp-float";
import { BackToTop } from "@/components/layout/floating/back-to-top";
import { NetworkStatusBanner } from "@/components/layout/floating/network-status-banner";
import { ApiActivityBar } from "@/components/layout/floating/api-activity-bar";
import { JsonLd } from "@/components/shared/json-ld";
import { AnalyticsSlot } from "@/components/shared/analytics-slot";
import "./globals.css";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "600", "700"],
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
      className={`${rajdhani.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable} antialiased`}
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
          <Suspense fallback={null}>
            <ApiActivityBar />
          </Suspense>
          <SiteHeader />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
          <BackToTop />
          <Suspense fallback={null}>
            <NetworkStatusBanner />
          </Suspense>
          <Suspense fallback={null}>
            <WhatsAppFloat />
          </Suspense>
        </AppProviders>
      </body>
    </html>
  );
}
