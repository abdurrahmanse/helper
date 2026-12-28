import type { Metadata } from "next";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import {
  DocumentChecklistTracker,
  ScamRedFlagChecker,
} from "@/modules/documents";

export const metadata: Metadata = {
  title: "Legal Document & BMET Tracker",
  description:
    "Track your Bangladeshi e-Passport, PCC, BMET clearance, MOFA attestation, and verify foreign job offers for scam red flags.",
};

export default function DocumentsPage() {
  return (
    <>
      <DynamicPageBanner page="documents" />
      <Container className="space-y-14 py-12 sm:py-16">
        <DocumentChecklistTracker />
        <ScamRedFlagChecker />
      </Container>
      <RelatedPagesStrip
        routes={["cvGuide", "services", "assessment", "contact"]}
      />
      <PageCtaBanner />
    </>
  );
}
