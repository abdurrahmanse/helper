import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { ProfessionsExplorer } from "@/src/modules/professions/components/professions-explorer";

export const metadata: Metadata = {
  title: "Profession Pathways",
  description:
    "Global career roadmaps for doctors, registered nurses, pharmacists, engineers, IT specialists, hospitality staff, and skilled trades.",
};

export default function ProfessionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="All Professions"
        title="International Career Pathways by Profession"
        description="Filter by sector to see required licenses, language benchmarks, typical timelines, and top destination corridors."
        imageSrc="/images/visual-healthcare.svg"
        imageAlt="Global medical and skilled profession pathways"
        imageBadge="7 Career Tracks"
      />
      <Container className="py-16">
        <ProfessionsExplorer />
      </Container>
    </>
  );
}
