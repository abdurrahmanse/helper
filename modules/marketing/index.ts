export { HeroSection } from "@/modules/marketing/hero-section";
export { ServicesSection } from "@/modules/marketing/services-section";
export { HowItWorksSection } from "@/modules/marketing/how-it-works-section";
export { CountryGuidesSection } from "@/modules/marketing/country-guides-section";
export { AboutUsSection } from "@/modules/marketing/about-us-section";
export { FounderProfileHero } from "@/modules/marketing/founder-profile-hero";
export { FounderHowIServe } from "@/modules/marketing/founder-how-i-serve";
export { FounderValuesTimeline } from "@/modules/marketing/founder-values-timeline";
export { TestimonialsCarousel } from "@/modules/marketing/testimonials-carousel";
export { FaqSection } from "@/modules/marketing/faq-section";
export { ContactSection } from "@/modules/marketing/contact-section";
export { BeforeAfterCvShowcase } from "@/modules/marketing/before-after-cv-showcase";
export { OfficialPortalsStrip } from "@/modules/marketing/official-portals-strip";
export { QuickPathwayFinder } from "@/modules/marketing/quick-pathway-finder";
export { contactRepository, marketingRepository } from "@/modules/marketing/repository";
export {
  useContactMutation,
  usePortalsQuery,
  useTestimonialsQuery,
} from "@/modules/marketing/hooks";
export {
  contactInquirySchema,
  contactResponseSchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
} from "@/modules/marketing/schema";
