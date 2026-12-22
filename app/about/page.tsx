import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/page-banner";
import {
  AboutUsSection,
  TestimonialsCarousel,
  FaqSection,
} from "@/modules/marketing";

export const metadata: Metadata = {
  title: "About HELPER",
  description:
    "Learn about HELPER—an independent global career guidance profile built for transparency, direct applications, and zero middlemen.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About HELPER"
        eyebrowBn="HELPER পরিচিতি"
        title="Independent Global Career Guidance"
        titleBn="স্বাধীন গ্লোবাল ক্যারিয়ার গাইডেন্স"
        description="A transparent profile highlighting my work helping doctors, nurses, engineers, and skilled professionals prepare for international opportunities."
        descriptionBn="ডাক্তার, নার্স, ইঞ্জিনিয়ার ও দক্ষ পেশাজীবীদের আন্তর্জাতিক ক্যারিয়ারের প্রস্তুতিতে সহায়তা করার একটি স্বচ্ছ প্রোফাইল।"
        imageSrc="/images/abdurrahman.jpg"
        imageAlt="Abdur Rahman — Founder of HELPER"
        imageBadge="Founder & Mentor"
        imageBadgeBn="ফাউন্ডার ও মেন্টর"
      />
      <AboutUsSection />
      <TestimonialsCarousel />
      <FaqSection />
    </>
  );
}
