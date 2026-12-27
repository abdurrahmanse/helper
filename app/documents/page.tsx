import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import {
  DocumentChecklistTracker,
  ScamRedFlagChecker,
} from "@/modules/documents";
import { documentsPageData } from "@/data";

export const metadata: Metadata = {
  title: "Legal Document & BMET Tracker",
  description:
    "Track your Bangladeshi e-Passport, PCC, BMET clearance, MOFA attestation, and verify foreign job offers for scam red flags.",
};

export default function DocumentsPage() {
  const { banner } = documentsPageData;
  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc={banner.imageSrc}
        imageAlt={banner.imageAlt}
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
      <Container className="space-y-14 py-12 sm:py-16">
        <DocumentChecklistTracker />
        <ScamRedFlagChecker />
      </Container>
      <RelatedPagesStrip
        routes={["cvGuide", "services", "assessment", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
