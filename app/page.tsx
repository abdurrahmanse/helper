import { HeroSection } from "@/src/modules/marketing/components/hero-section";
import { ServicesSection } from "@/src/modules/marketing/components/services-section";
import { HowItWorksSection } from "@/src/modules/marketing/components/how-it-works-section";
import { CountryGuidesSection } from "@/src/modules/marketing/components/country-guides-section";
import { AboutUsSection } from "@/src/modules/marketing/components/about-us-section";
import { TestimonialsCarousel } from "@/src/modules/marketing/components/testimonials-carousel";
import { FaqSection } from "@/src/modules/marketing/components/faq-section";
import { ContactSection } from "@/src/modules/marketing/components/contact-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <CountryGuidesSection />
      <AboutUsSection />
      <TestimonialsCarousel />
      <FaqSection />
      <ContactSection />
    </>
  );
}
