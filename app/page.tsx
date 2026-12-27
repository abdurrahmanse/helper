import { Suspense } from "react";
import {
  HeroSection,
  LegalRoutesTicker,
  ServicesSection,
  AboutUsSection,
  FreeToolsStrip,
} from "@/modules/marketing";
import { VideoShowcaseSection } from "@/modules/media";
import { WorldwideGuidanceBanner } from "@/modules/destinations";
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
