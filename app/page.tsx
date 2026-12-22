import { Suspense } from "react";
import {
  HeroSection,
  QuickPathwayFinder,
  BeforeAfterCvShowcase,
  ServicesSection,
  OfficialPortalsStrip,
  HowItWorksSection,
  CountryGuidesSection,
  AboutUsSection,
  TestimonialsCarousel,
  FaqSection,
  ContactSection,
} from "@/modules/marketing";
import { VideoShowcaseSection } from "@/modules/media";
import { CorridorMarquee } from "@/components/motion/corridor-marquee";
import {
  BentoSkeleton,
  ContactSkeleton,
  FaqSkeleton,
  HeroSkeleton,
  PortalsSkeleton,
  ProcessSkeleton,
  TestimonialsSkeleton,
  VideoGridSkeleton,
} from "@/components/skeletons";
import { Container } from "@/components/shared/container";

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      <CorridorMarquee />

      <Suspense fallback={<PortalsSkeleton />}>
        <QuickPathwayFinder />
      </Suspense>

      <Suspense
        fallback={
          <Container className="py-16">
            <VideoGridSkeleton count={4} />
          </Container>
        }
      >
        <VideoShowcaseSection />
      </Suspense>

      <Suspense fallback={<BentoSkeleton />}>
        <BeforeAfterCvShowcase />
      </Suspense>

      <Suspense fallback={<BentoSkeleton />}>
        <ServicesSection />
      </Suspense>

      <Suspense fallback={<PortalsSkeleton />}>
        <OfficialPortalsStrip />
      </Suspense>

      <Suspense fallback={<ProcessSkeleton />}>
        <HowItWorksSection />
      </Suspense>

      <Suspense fallback={<BentoSkeleton />}>
        <CountryGuidesSection />
      </Suspense>

      <Suspense fallback={<BentoSkeleton />}>
        <AboutUsSection />
      </Suspense>

      <Suspense fallback={<TestimonialsSkeleton />}>
        <TestimonialsCarousel />
      </Suspense>

      <Suspense fallback={<FaqSkeleton />}>
        <FaqSection />
      </Suspense>

      <Suspense fallback={<ContactSkeleton />}>
        <ContactSection />
      </Suspense>
    </>
  );
}
