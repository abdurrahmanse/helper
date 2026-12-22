import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { Container } from "@/components/shared/container";
import { AssessmentForm } from "@/modules/assessment/assessment-form";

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
        eyebrowBn="যোগ্যতা যাচাই"
        title="Get Your Personalized Global Career Roadmap"
        titleBn="আপনার গ্লোবাল ক্যারিয়ার রোডম্যাপ নিন"
        description="Share your profession, experience, and target country. HELPER provides independent guidance—never guaranteed job or visa promises."
        descriptionBn="আপনার পেশা, অভিজ্ঞতা ও পছন্দের দেশ জানান—আমরা একটি স্বচ্ছ ও বাস্তবসম্মত রোডম্যাপ দেব।"
        imageSrc="/images/hero-global-routes.svg"
        imageAlt="Global career roadmap visualization"
        imageBadge="Free Check"
        imageBadgeBn="ফ্রি যাচাই"
      />
      <Container className="max-w-3xl py-16">
        <AssessmentForm />
      </Container>
    </>
  );
}
