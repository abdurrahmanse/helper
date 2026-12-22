import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { AboutUsSection } from "@/src/modules/marketing/components/about-us-section";
import { TestimonialsCarousel } from "@/src/modules/marketing/components/testimonials-carousel";
import { FaqSection } from "@/src/modules/marketing/components/faq-section";

export const metadata: Metadata = {
  title: "About HELPER",
  description:
    "Learn about HELPER—an independent global career guidance profile built for transparency, direct applications, and zero middlemen.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About HELPER"
        title="Independent Global Career Guidance"
        description="A transparent profile highlighting my work helping doctors, nurses, engineers, and skilled professionals prepare for international opportunities."
        imageSrc="/images/engineering-tech.jpg"
        imageAlt="HELPER career guidance profile"
        imageBadge="Zero Middlemen"
      />
      <AboutUsSection />
      <TestimonialsCarousel />
      <FaqSection />
    </>
  );
}
