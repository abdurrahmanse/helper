import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ProfessionsExplorer } from "@/modules/professions";

export const metadata: Metadata = {
  title: "Profession Pathways",
  description:
    "Visual global career roadmaps for doctors, registered nurses, pharmacists, engineers, IT specialists, hospitality staff, and skilled trades.",
};

export default function ProfessionsPage() {
  return (
    <>
      <DynamicPageBanner page="professions" />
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
