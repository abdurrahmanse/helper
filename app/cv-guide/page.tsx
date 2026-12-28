import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { CvArchitectureStudio } from "@/modules/cv-guide/cv-architecture-studio";

export const metadata: Metadata = {
  title: "International CV Studio",
  description:
    "Order your global ATS CV sections and check your international readiness score.",
};

export default function CvGuidePage() {
  return (
    <>
      <DynamicPageBanner page="cvGuide" />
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
