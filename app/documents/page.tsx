import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { DocumentChecklistTracker } from "@/modules/documents/document-checklist-tracker";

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
        eyebrowBn="ডকুমেন্ট চেকলিস্ট"
        title="Passport, Clearance & Attestation Tracker"
        titleBn="পাসপোর্ট, ক্লিয়ারেন্স ও সত্যায়ন ট্র্যাকার"
        description="Track every document required for international job applications and work visa filing. Your progress saves automatically."
        descriptionBn="বিদেশে চাকরি ও ওয়ার্ক ভিসার জন্য প্রয়োজনীয় প্রতিটি ডকুমেন্ট ট্র্যাক করুন—অগ্রগতি অটোমেটিক সেভ থাকবে।"
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="Passport and verified document preparation desk"
        imageBadge="9-Point Tracker"
        imageBadgeBn="৯টি ধাপ"
      />
      <Container className="py-16">
        <DocumentChecklistTracker />
      </Container>
      <PageCtaBanner />
    </>
  );
}
