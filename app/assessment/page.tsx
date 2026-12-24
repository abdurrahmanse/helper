import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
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
      <PageBanner
        eyebrow="Readiness Check"
        eyebrowBn="প্রস্তুতি যাচাই"
        title="Check Your Global Readiness"
        titleBn="আপনার বিদেশ প্রস্তুতি যাচাই করুন"
        description="Share your skill & country for a clear legal guide."
        descriptionBn="পেশা ও পছন্দের দেশ জানান—সঠিক লিগ্যাল গাইড পাবেন।"
        imageSrc="/images/hero-global-routes.svg"
        imageAlt="Global career roadmap visualization"
        imageBadge="Free Check"
        imageBadgeBn="ফ্রি যাচাই"
      />
      <Container className="max-w-3xl py-12 sm:py-16">
        <AssessmentForm />
      </Container>
      <PageCtaBanner />
    </>
  );
}
