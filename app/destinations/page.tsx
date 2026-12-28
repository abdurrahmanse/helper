import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import {
  DestinationsGrid,
  WorldwideGuidanceBanner,
} from "@/modules/destinations";

export const metadata: Metadata = {
  title: "Worldwide Destinations & Open Country Guidance",
  description:
    "No fixed country limits — direct application, CV, passport, document attestation, and work visa guidance for any country worldwide.",
};

export default function DestinationsPage() {
  return (
    <>
      <DynamicPageBanner page="destinations" />
      <Container className="space-y-14 py-14">
        <WorldwideGuidanceBanner />
        <DestinationsGrid />
      </Container>
      <RelatedPagesStrip
        routes={["services", "professions", "documents", "videos"]}
      />
      <PageCtaBanner />
    </>
  );
}
