import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { DocumentChecklistTracker } from "@/modules/documents/document-checklist-tracker";
import { documentsPageData } from "@/data";

export const metadata: Metadata = {
  title: "Legal Document & BMET Tracker",
  description:
    "Track your Bangladeshi e-Passport, PCC, BMET clearance, MOFA attestation, and medical checklist.",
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
      <Container className="py-12 sm:py-16">
        <DocumentChecklistTracker />
      </Container>
      <PageCtaBanner />
    </>
  );
}
