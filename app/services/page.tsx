import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ServicesCatalog } from "@/modules/services";
import { LegalVsBrokerCard } from "@/modules/marketing";

export const metadata: Metadata = {
  title: "Services & Guidance Support",
  description:
    "International CV preparation, direct application tutorials, passport & attestation guidance, and work visa/PR education.",
};

export default function ServicesPage() {
  return (
    <>
      <DynamicPageBanner page="services" />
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
