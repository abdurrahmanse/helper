import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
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
      <PageBanner
        eyebrow="YouTube & Facebook Hub"
        eyebrowBn="ইউটিউব ও ফেসবুক হাব"
        title="Video Walkthroughs & Direct-Apply Tutorials"
        titleBn="ভিডিও টিউটোরিয়াল ও সরাসরি আবেদনের গাইড"
        description="Real screen-by-screen tutorials on official employer portals, CV rewrites, document verification, and work visa realities."
        descriptionBn="অফিশিয়াল এমপ্লয়ার পোর্টাল, সিভি সংশোধন, ডকুমেন্ট সত্যায়ন এবং ওয়ার্ক ভিসার বাস্তব নিয়ম নিয়ে বিস্তারিত ভিডিও টিউটোরিয়াল।"
        imageSrc="/images/country-gulf-canada.jpg"
        imageAlt="HELPER YouTube and Facebook video studio"
        imageBadge="Creator Hub"
        imageBadgeBn="ক্রিয়েটর হাব"
      />
      <Container className="py-16">
        <VideoHubExplorer />
      </Container>
      <PageCtaBanner />
    </>
  );
}
