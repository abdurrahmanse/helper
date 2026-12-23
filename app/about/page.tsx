import type { Metadata } from "next";
import { PageCtaBanner } from "@/components/shared";
import {
  FounderProfileHero,
  FounderHowIServe,
  FounderValuesTimeline,
  TestimonialsCarousel,
  FaqSection,
} from "@/modules/marketing";

export const metadata: Metadata = {
  title: "About Abdur Rahman — HELPER",
  description:
    "Meet Abdur Rahman, founder of HELPER—an independent global career guide and YouTube/Facebook educator helping professionals apply abroad without middlemen.",
};

export default function AboutPage() {
  return (
    <>
      <FounderProfileHero />
      <FounderHowIServe />
      <FounderValuesTimeline />
      <TestimonialsCarousel />
      <FaqSection />
      <PageCtaBanner />
    </>
  );
}
