import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { AssessmentForm } from "@/modules/assessment/assessment-form";

export const metadata: Metadata = {
  title: "Free Readiness Check",
  description:
    "Share your profession and target country for a legal, low-cost overseas roadmap.",
};

export default function AssessmentPage() {
  return (
    <>
      <DynamicPageBanner page="assessment" />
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
