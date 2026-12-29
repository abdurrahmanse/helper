import { Suspense } from "react";
import { rootMetadata, rootViewport } from "@/config/metadata";
import { fontVariables } from "@/styles/fonts";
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

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${fontVariables} antialiased`}
    >
      <body className="relative flex min-h-screen flex-col bg-background text-foreground">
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
