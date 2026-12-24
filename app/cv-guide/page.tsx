import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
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
      <PageBanner
        eyebrow="CV Studio"
        eyebrowBn="সিভি স্টুডিও"
        title="International ATS CV Studio"
        titleBn="ইন্টারন্যাশনাল ATS সিভি স্টুডিও"
        description="Order your CV sections & check your ATS score."
        descriptionBn="সিভি সেকশন সাজান ও ATS স্কোর যাচাই করুন।"
        imageSrc="/images/visual-cv-passport.svg"
        imageAlt="International ATS CV illustration"
        imageBadge="Free Tool"
        imageBadgeBn="ফ্রি টুল"
      />
      <Container className="py-12 sm:py-16">
        <CvArchitectureStudio />
      </Container>
      <PageCtaBanner />
    </>
  );
}
