import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ProfessionsExplorer } from "@/modules/professions";
import { professionsPageData } from "@/data";

export const metadata: Metadata = {
  title: "Profession Pathways",
  description:
    "Visual global career roadmaps for doctors, registered nurses, pharmacists, engineers, IT specialists, hospitality staff, and skilled trades.",
};

export default function ProfessionsPage() {
  const { banner } = professionsPageData;
  return (
    <>
      <PageBanner
        variant="professions"
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc="/images/visual-healthcare.svg"
        imageAlt="Global medical and skilled profession pathways"
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
      <Container className="py-14">
        <ProfessionsExplorer />
      </Container>
      <RelatedPagesStrip
        routes={["services", "destinations", "cvGuide", "assessment"]}
      />
      <PageCtaBanner />
    </>
  );
}
