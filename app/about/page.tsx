import type { Metadata } from "next";
import { PageCtaBanner, RelatedPagesStrip } from "@/components/shared";
import {
  FounderProfileHero,
  FounderHowIServe,
  FounderWorkflowShowcase,
  FounderCreatorSpotlight,
  FounderValuesTimeline,
} from "@/modules/marketing";

export const metadata: Metadata = {
  title: "About Abdur Rahman — HELPER",
  description:
    "Meet Abdur Rahman, founder of HELPER—building skilled Bangladeshi manpower for legal, low-cost global careers without brokers.",
};

export default function AboutPage() {
  return (
    <>
      <FounderProfileHero />
      <FounderHowIServe />
      <FounderWorkflowShowcase />
      <FounderCreatorSpotlight />
      <FounderValuesTimeline />
      <RelatedPagesStrip routes={["services", "videos", "professions", "contact"]} />
      <PageCtaBanner />
    </>
  );
}
