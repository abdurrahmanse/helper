import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { VideoHubExplorer } from "@/modules/media";
import { videosPageData } from "@/data";

export const metadata: Metadata = {
  title: "YouTube & Facebook Video Guides",
  description:
    "Watch step-by-step YouTube tutorials and Facebook reels on direct overseas applications, ATS CV preparation, passports, and work visas.",
};

export default function VideosPage() {
  const { banner } = videosPageData;
  return (
    <>
      <PageBanner
        variant="videos"
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc="/images/country-gulf-canada.jpg"
        imageAlt="HELPER YouTube and Facebook video studio"
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
      <Container className="py-14">
        <VideoHubExplorer />
      </Container>
      <RelatedPagesStrip
        routes={["services", "destinations", "documents", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
