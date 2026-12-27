import type { Metadata } from "next";
import {
  PageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ServicesCatalog } from "@/modules/services";
import { LegalVsBrokerCard } from "@/modules/marketing";
import { servicesPageData } from "@/data";

export const metadata: Metadata = {
  title: "Services & Guidance Support",
  description:
    "International CV preparation, direct application tutorials, passport & attestation guidance, and work visa/PR education.",
};

export default function ServicesPage() {
  const { banner } = servicesPageData;
  return (
    <>
      <PageBanner
        variant="services"
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="CV and passport documentation workspace"
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
      <Container className="space-y-14 py-14">
        <ServicesCatalog />
        <LegalVsBrokerCard />
      </Container>
      <RelatedPagesStrip
        routes={["professions", "documents", "cvGuide", "assessment"]}
      />
      <PageCtaBanner />
    </>
  );
}
