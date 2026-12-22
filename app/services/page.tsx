import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { ServicesCatalog } from "@/src/modules/services/components/services-catalog";

export const metadata: Metadata = {
  title: "Services & Guidance Support",
  description:
    "International CV preparation, direct application tutorials, passport & attestation guidance, and work visa/PR education.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Guidance & Support"
        title="Transparent International Career Support"
        description="From ATS-verified CVs and direct-application tutorials to passport, Police Clearance, MOFA attestation, and licensing checklists—without middlemen."
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="CV and passport documentation workspace"
        imageBadge="Direct Guidance"
      />
      <Container className="py-16">
        <ServicesCatalog />
      </Container>
    </>
  );
}
