import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { DocumentChecklistTracker } from "@/modules/documents/document-checklist-tracker";

export const metadata: Metadata = {
  title: "Legal Document & BMET Tracker",
  description:
    "Track your Bangladeshi e-Passport, PCC, BMET clearance, MOFA attestation, and medical checklist.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal Documents"
        eyebrowBn="লিগ্যাল ডকুমেন্টস"
        title="Passport, BMET & Attestation Tracker"
        titleBn="পাসপোর্ট, BMET ও সত্যায়ন ট্র্যাকার"
        description="Track every legal document yourself—auto-saved."
        descriptionBn="পাসপোর্ট, PCC, BMET ও MOFA অগ্রগতি ট্র্যাক করুন।"
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="Passport and legal document preparation desk"
        imageBadge="10-Step Tracker"
        imageBadgeBn="১০টি ধাপ"
      />
      <Container className="py-12 sm:py-16">
        <DocumentChecklistTracker />
      </Container>
      <PageCtaBanner />
    </>
  );
}
