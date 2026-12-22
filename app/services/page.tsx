import type { Metadata } from "next";
import { PageBanner, PageCtaBanner } from "@/components/shared";
import { Container } from "@/components/shared/container";
import { ServicesCatalog } from "@/modules/services";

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
        eyebrowBn="গাইডেন্স ও সাপোর্ট"
        title="Transparent International Career Support"
        titleBn="স্বচ্ছ আন্তর্জাতিক ক্যারিয়ার সাপোর্ট"
        description="From ATS-verified CVs and direct-application tutorials to passport, Police Clearance, MOFA attestation, and licensing checklists—without middlemen."
        descriptionBn="ATS-ভেরিফাইড সিভি ও সরাসরি আবেদনের টিউটোরিয়াল থেকে শুরু করে পাসপোর্ট, পুলিশ ক্লিয়ারেন্স, MOFA সত্যায়ন ও লাইসেন্সিং গাইডলাইন—দালাল ছাড়াই।"
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="CV and passport documentation workspace"
        imageBadge="Direct Guidance"
        imageBadgeBn="সরাসরি গাইডেন্স"
      />
      <Container className="py-16">
        <ServicesCatalog />
      </Container>
      <PageCtaBanner />
    </>
  );
}
