import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { CvArchitectureStudio } from "@/src/modules/cv-guide/components/cv-architecture-studio";

export const metadata: Metadata = {
  title: "CV Studio & ATS Checklist",
  description:
    "Reorder international CV sections via drag-and-drop and score your resume against global ATS standards.",
};

export default function CvGuidePage() {
  return (
    <>
      <PageBanner
        eyebrow="CV Studio"
        title="International CV Architecture & ATS Readiness"
        description="Drag and drop sections to mirror NHS, Europass, Canadian, or Gulf expectations and check your ATS readiness score."
        imageSrc="/images/visual-cv-passport.svg"
        imageAlt="International ATS CV and passport illustration"
        imageBadge="Interactive Studio"
      />
      <Container className="py-16">
        <CvArchitectureStudio />
      </Container>
    </>
  );
}
