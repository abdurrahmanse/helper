import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { AssessmentForm } from "@/src/modules/assessment/components/assessment-form";

export const metadata: Metadata = {
  title: "Free Career Readiness Assessment",
  description:
    "Submit your profession and target destination for a personalized international CV, documentation, and direct-application roadmap.",
};

export default function AssessmentPage() {
  return (
    <>
      <PageBanner
        eyebrow="Readiness Assessment"
        title="Get Your Personalized Global Career Roadmap"
        description="Share your profession, experience, and target country. HELPER provides independent guidance—never guaranteed job or visa promises."
        imageSrc="/images/hero-global-routes.svg"
        imageAlt="Global career roadmap visualization"
        imageBadge="Free Check"
      />
      <Container className="max-w-3xl py-16">
        <AssessmentForm />
      </Container>
    </>
  );
}
