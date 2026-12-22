import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { CvArchitectureStudio } from "@/modules/cv-guide/cv-architecture-studio";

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
        eyebrowBn="সিভি স্টুডিও"
        title="International CV Architecture & ATS Readiness"
        titleBn="ইন্টারন্যাশনাল সিভি ও ATS স্কোর চেকার"
        description="Drag and drop sections to mirror NHS, Europass, Canadian, or Gulf expectations and check your ATS readiness score."
        descriptionBn="ড্র্যাগ অ্যান্ড ড্রপ করে ইউকে, ইউরোপ, কানাডা বা গালফ স্ট্যান্ডার্ড অনুযায়ী সিভি সাজান এবং ATS স্কোর যাচাই করুন।"
        imageSrc="/images/visual-cv-passport.svg"
        imageAlt="International ATS CV and passport illustration"
        imageBadge="Interactive Studio"
        imageBadgeBn="ইন্টারঅ্যাক্টিভ টুল"
      />
      <Container className="py-16">
        <CvArchitectureStudio />
      </Container>
      <PageCtaBanner />
    </>
  );
}
