import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import { ContactSection } from "@/modules/marketing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to HELPER for independent guidance on international CVs, passports, documentation, and direct overseas job applications.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        variant="contact"
        eyebrow="Contact"
        eyebrowBn="যোগাযোগ"
        title="Connect With the HELPER Desk"
        titleBn="HELPER গাইডেন্স ডেস্কের সাথে যোগাযোগ করুন"
        description="Have questions about your CV, documentation, or overseas career pathway? Send a message directly."
        descriptionBn="সিভি, পাসপোর্ট, ডকুমেন্টেশন বা বিদেশি চাকরিতে আবেদন নিয়ে কোনো প্রশ্ন থাকলে সরাসরি বার্তা পাঠান।"
        imageSrc="/images/hero-global-routes.svg"
        imageAlt="Global career routes visual"
        imageBadge="Worldwide Desk"
        imageBadgeBn="গ্লোবাল ডেস্ক"
      />
      <ContactSection />
    </>
  );
}
