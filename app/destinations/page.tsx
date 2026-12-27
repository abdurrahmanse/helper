import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import {
  DestinationsGrid,
  WorldwideGuidanceBanner,
} from "@/modules/destinations";
import { destinationsPageData } from "@/data";

export const metadata: Metadata = {
  title: "Worldwide Destinations & Open Country Guidance",
  description:
    "No fixed country limits — direct application, CV, passport, document attestation, and work visa guidance for any country worldwide.",
};

export default function DestinationsPage() {
  const { banner } = destinationsPageData;
  return (
    <>
      <PageBanner
        variant="destinations"
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc="/images/country-uk-europe.jpg"
        imageAlt="Worldwide open global destinations"
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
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
