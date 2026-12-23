export { HeroSection } from "@/modules/marketing/hero-section";
export { ServicesSection } from "@/modules/marketing/services-section";
export { AboutUsSection } from "@/modules/marketing/about-us-section";
export { FounderProfileHero } from "@/modules/marketing/founder-profile-hero";
export { FounderHowIServe } from "@/modules/marketing/founder-how-i-serve";
export { FounderValuesTimeline } from "@/modules/marketing/founder-values-timeline";
export { ContactSection } from "@/modules/marketing/contact-section";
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
