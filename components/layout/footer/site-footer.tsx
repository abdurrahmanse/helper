"use client";

import { BrandLogo } from "@/components/shared/brand-logo";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { Container } from "@/components/shared/container";
import { FooterNav } from "@/components/layout/footer/footer-nav";
import { FooterDisclaimer } from "@/components/layout/footer/footer-disclaimer";
import { FooterBottomBar } from "@/components/layout/footer/footer-bottom-bar";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useI18n } from "@/providers/locale-provider";

export function SiteFooter() {
  const { locale } = useI18n();
  const { data: copy } = useSiteCopyQuery(locale);

  return (
    <footer className="relative overflow-hidden bg-card/90">
      <BdFlagBackdrop variant="card" pattern="horizon" />
      <Container className="relative z-10 space-y-6 py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <BrandLogo />
            <p className="text-xs text-muted-foreground">
              {copy.footer.subtitle}
            </p>
          </div>
          <FooterNav contactLabel={copy.footer.contactLabel} />
        </div>

        <FooterDisclaimer text={copy.about.disclaimer} />

        <FooterBottomBar
          copyright={copy.footer.copyright}
          cvToolLabel={copy.footer.cvTool}
          docToolLabel={copy.footer.docTool}
        />
      </Container>
    </footer>
  );
}
