import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { CardGridSkeleton } from "@/components/skeletons";

const CvArchitectureStudio = dynamic(
  () =>
    import("@/modules/cv-guide/cv-architecture-studio").then(
      (mod) => mod.CvArchitectureStudio
    ),
  {
    loading: () => <CardGridSkeleton count={4} columns={2} withMedia={false} />,
  }
);

export const metadata: Metadata = {
  title: "International CV Studio",
  description:
    "Order your global ATS CV sections and check your international readiness score.",
};

export default function CvGuidePage() {
  return (
    <>
      <DynamicPageBanner page="cvGuide" />
      <Container className="py-12 sm:py-16">
        <CvArchitectureStudio />
      </Container>
      <RelatedPagesStrip
        routes={["documents", "services", "assessment", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
