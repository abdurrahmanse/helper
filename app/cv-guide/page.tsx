import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { CvArchitectureStudio } from "@/modules/cv-guide/cv-architecture-studio";
import { cvGuidePageData } from "@/data";

export const metadata: Metadata = {
  title: "International CV Studio",
  description:
    "Order your global ATS CV sections and check your international readiness score.",
};

export default function CvGuidePage() {
  const { banner } = cvGuidePageData;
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
        <CvArchitectureStudio />
      </Container>
      <RelatedPagesStrip
        routes={["documents", "services", "assessment", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
