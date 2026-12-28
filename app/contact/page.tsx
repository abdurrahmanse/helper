import type { Metadata } from "next";
import { DynamicPageBanner, RelatedPagesStrip } from "@/components/shared";
import { ContactSection } from "@/modules/marketing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to HELPER for independent guidance on legal overseas jobs, CVs, passports, and documents.",
};

export default function ContactPage() {
  return (
    <>
      <DynamicPageBanner page="contact" />
      <ContactSection />
      <RelatedPagesStrip routes={["services", "assessment", "videos", "about"]} />
    </>
  );
}
