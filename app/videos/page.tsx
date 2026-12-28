import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { VideoHubExplorer } from "@/modules/media";

export const metadata: Metadata = {
  title: "YouTube & Facebook Video Guides",
  description:
    "Watch step-by-step YouTube tutorials and Facebook reels on direct overseas applications, ATS CV preparation, passports, and work visas.",
};

export default function VideosPage() {
  return (
    <>
      <DynamicPageBanner page="videos" />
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
