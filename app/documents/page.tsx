import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { Container } from "@/src/components/shared/container";
import { DocumentChecklistTracker } from "@/src/modules/documents/components/document-checklist-tracker";

export const metadata: Metadata = {
  title: "Document Readiness Tracker",
  description:
    "Interactive checklist for e-Passport, Police Clearance, BMDC/BNMC Good Standing, MOFA attestation, and medical clearance.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Document Readiness"
        title="Passport, Clearance & Attestation Tracker"
        description="Track every document required for international job applications and work visa filing. Your progress saves automatically."
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="Passport and verified document preparation desk"
        imageBadge="9-Point Tracker"
      />
      <Container className="py-16">
        <DocumentChecklistTracker />
      </Container>
    </>
  );
}
