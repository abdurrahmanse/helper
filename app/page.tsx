import { Suspense } from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/modules/marketing/home/hero-section";
import { LegalRoutesTicker } from "@/modules/marketing/home/legal-routes-ticker";
import { ServicesSection } from "@/modules/marketing/home/services-section";
import { WorldwideGuidanceBanner } from "@/modules/destinations/worldwide-guidance-banner";
import {
  Container,
  PageCtaBanner,
  RelatedPagesStrip,
  Section,
  SectionErrorBoundary,
} from "@/components/shared";
import {
  BentoSkeleton,
  HeroSkeleton,
  VideoGridSkeleton,
} from "@/components/skeletons";

const VideoShowcaseSection = dynamic(
  () =>
    import("@/modules/media/video-showcase-section").then(
      (mod) => mod.VideoShowcaseSection
    ),
  {
    loading: () => (
      <Container className="py-16">
        <VideoGridSkeleton count={3} />
      </Container>
    ),
  }
);

const AboutUsSection = dynamic(
  () =>
    import("@/modules/marketing/home/about-us-section").then(
      (mod) => mod.AboutUsSection
    ),
  { loading: () => <BentoSkeleton /> }
);

const FreeToolsStrip = dynamic(
  () =>
    import("@/modules/marketing/home/free-tools-strip").then(
      (mod) => mod.FreeToolsStrip
    ),
  { loading: () => <BentoSkeleton /> }
);

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      <LegalRoutesTicker />

      <SectionErrorBoundary>
        <Suspense fallback={<BentoSkeleton />}>
          <ServicesSection />
        </Suspense>
      </SectionErrorBoundary>

      <SectionErrorBoundary>
        <Suspense
          fallback={
            <Container className="py-16">
              <VideoGridSkeleton count={3} />
            </Container>
          }
        >
          <VideoShowcaseSection />
        </Suspense>
      </SectionErrorBoundary>

      <Section id="worldwide" tone="muted">
        <WorldwideGuidanceBanner />
      </Section>

      <Suspense fallback={<BentoSkeleton />}>
        <AboutUsSection />
      </Suspense>

      <FreeToolsStrip />

      <RelatedPagesStrip
        routes={["services", "professions", "destinations", "contact"]}
        title="Explore Every Guide"
        titleBn="প্রয়োজনীয় পেজগুলোতে সরাসরি যান"
        showHomeLink={false}
      />

      <PageCtaBanner />
    </>
  );
}
