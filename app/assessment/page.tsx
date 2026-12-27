import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { AssessmentForm } from "@/modules/assessment/assessment-form";
import { assessmentPageData } from "@/data";

export const metadata: Metadata = {
  title: "Free Readiness Check",
  description:
    "Share your profession and target country for a legal, low-cost overseas roadmap.",
};

export default function AssessmentPage() {
  const { banner } = assessmentPageData;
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
      <Container className="max-w-3xl py-12 sm:py-16">
        <AssessmentForm />
      </Container>
      <RelatedPagesStrip
        routes={["services", "documents", "cvGuide", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
