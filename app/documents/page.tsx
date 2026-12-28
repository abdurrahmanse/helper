import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  DynamicPageBanner,
  PageCtaBanner,
  RelatedPagesStrip,
} from "@/components/shared";
import { Container } from "@/components/shared/container";
import { CardGridSkeleton } from "@/components/skeletons";
import { DocumentChecklistTracker } from "@/modules/documents";

const ScamRedFlagChecker = dynamic(
  () =>
    import("@/modules/documents/scam-red-flag-checker").then(
      (mod) => mod.ScamRedFlagChecker
    ),
  {
    loading: () => <CardGridSkeleton count={4} columns={2} withMedia={false} />,
  }
);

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
