import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ProfessionsExplorer } from "@/modules/professions";

export const metadata: Metadata = {
  title: "Profession Pathways",
  description:
    "Global career roadmaps for doctors, registered nurses, pharmacists, engineers, IT specialists, hospitality staff, and skilled trades.",
};

export default function ProfessionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="All Professions"
        eyebrowBn="সকল পেশা"
        title="International Career Pathways by Profession"
        titleBn="পেশা অনুযায়ী আন্তর্জাতিক ক্যারিয়ার পথ"
        description="Filter by sector to see required licenses, language benchmarks, typical timelines, and top destination corridors."
        descriptionBn="আপনার পেশা অনুযায়ী প্রয়োজনীয় লাইসেন্স, ভাষার যোগ্যতা, আনুমানিক সময় এবং সেরা দেশসমূহ দেখুন।"
        imageSrc="/images/visual-healthcare.svg"
        imageAlt="Global medical and skilled profession pathways"
        imageBadge="7 Career Tracks"
        imageBadgeBn="৭টি ক্যারিয়ার ট্র্যাক"
      />
      <Container className="py-16">
        <ProfessionsExplorer />
      </Container>
      <PageCtaBanner />
    </>
  );
}
