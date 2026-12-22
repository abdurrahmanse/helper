import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { LazyCorridorSalaryChart, DestinationsGrid } from "@/modules/destinations";

export const metadata: Metadata = {
  title: "Country Guides & Visa Corridors",
  description:
    "Compare work visa programs, PR pathways, salary benchmarks, and attestation rules across the UK, Germany, UAE, Saudi Arabia, Canada, and Japan.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Country Guides"
        eyebrowBn="দেশভিত্তিক গাইড"
        title="Global Destinations, Work Visas & PR Clarity"
        titleBn="বিশ্বের প্রধান গন্তব্য, ওয়ার্ক ভিসা ও PR গাইড"
        description="Explore official visa streams, language scores, and document attestation rules across leading international corridors."
        descriptionBn="যুক্তরাজ্য, জার্মানি, ইউএই, সৌদি আরব, কানাডা ও জাপানের অফিশিয়াল ওয়ার্ক ভিসা, ভাষা ও ডকুমেন্ট নিয়ম জানুন।"
        imageSrc="/images/country-uk-europe.jpg"
        imageAlt="Global destination skyline"
        imageBadge="14 Corridors"
        imageBadgeBn="১৪টি দেশ"
      />
      <Container className="space-y-12 py-16">
        <LazyCorridorSalaryChart />
        <DestinationsGrid />
      </Container>
      <PageCtaBanner />
    </>
  );
}
