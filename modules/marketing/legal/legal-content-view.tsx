"use client";

import { useLocale } from "@/providers/locale-provider";
import { Container, PageBanner } from "@/components/shared";
import { LegalPillarsGrid } from "@/modules/marketing/legal/legal-pillars-grid";
import { LegalCommitmentsStrip } from "@/modules/marketing/legal/legal-commitments-strip";
import { useLegalContentQuery } from "@/modules/marketing/hooks";

export function LegalContentView() {
  const { locale } = useLocale();
  const { data: t } = useLegalContentQuery(locale);

  return (
    <>
      <PageBanner
        eyebrow={t.banner.eyebrow}
        title={t.banner.title}
        description={t.banner.description}
        imageSrc="/images/cv-documents-desk.webp"
        imageAlt="Legal transparency and verified documentation"
        imageBadge={t.banner.badge}
      />
      <Container className="space-y-12 py-12 sm:py-16">
        <LegalPillarsGrid pillars={t.pillars} />
        <LegalCommitmentsStrip
          doTitle={t.doTitle}
          doList={t.doList}
          dontTitle={t.dontTitle}
          dontList={t.dontList}
        />
      </Container>
    </>
  );
}
