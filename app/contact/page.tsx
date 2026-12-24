import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { ContactSection } from "@/modules/marketing";
import { contactPageData } from "@/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to HELPER for independent guidance on legal overseas jobs, CVs, passports, and documents.",
};

export default function ContactPage() {
  const { banner } = contactPageData;
  return (
    <>
      <PageBanner
        variant="contact"
        eyebrow={banner.eyebrow}
        eyebrowBn={banner.eyebrowBn}
        title={banner.title}
        titleBn={banner.titleBn}
        description={banner.description}
        descriptionBn={banner.descriptionBn}
        imageSrc={banner.imageSrc}
        imageAlt={banner.imageAlt}
        imageBadge={banner.imageBadge}
        imageBadgeBn={banner.imageBadgeBn}
      />
      <ContactSection />
    </>
  );
}
