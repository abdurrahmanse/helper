import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { CorridorSalaryChart } from "@/src/modules/destinations/components/corridor-salary-chart";
import { DestinationsGrid } from "@/src/modules/destinations/components/destinations-grid";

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
        title="Global Destinations, Work Visas & PR Clarity"
        description="Explore official visa streams, language scores, and document attestation rules across leading international corridors."
        imageSrc="/images/country-uk-europe.jpg"
        imageAlt="Global destination skyline"
        imageBadge="14 Corridors"
      />
      <Container className="space-y-12 py-16">
        <CorridorSalaryChart />
        <DestinationsGrid />
      </Container>
    </>
  );
}
