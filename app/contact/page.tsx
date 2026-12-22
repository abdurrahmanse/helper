import type { Metadata } from "next";
import { PageBanner } from "@/src/components/shared/page-banner";
import { ContactSection } from "@/src/modules/marketing/components/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to HELPER for independent guidance on international CVs, passports, documentation, and direct overseas job applications.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Connect With the HELPER Desk"
        description="Have questions about your CV, documentation, or overseas career pathway? Send a message directly."
        imageSrc="/images/hero-global-routes.svg"
        imageAlt="Global career routes visual"
        imageBadge="Dhaka • Worldwide"
      />
      <ContactSection />
    </>
  );
}
