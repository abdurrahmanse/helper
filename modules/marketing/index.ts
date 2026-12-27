export { HeroSection } from "@/modules/marketing/hero-section";
export { LegalRoutesTicker } from "@/modules/marketing/legal-routes-ticker";
export { SavingsCalculatorCard } from "@/modules/marketing/savings-calculator-card";
export { ServicesSection } from "@/modules/marketing/services-section";
export { AboutUsSection } from "@/modules/marketing/about-us-section";
export { FreeToolsStrip } from "@/modules/marketing/free-tools-strip";
export { LegalVsBrokerCard } from "@/modules/marketing/legal-vs-broker-card";
export { FounderProfileHero } from "@/modules/marketing/founder-profile-hero";
export { FounderHowIServe } from "@/modules/marketing/founder-how-i-serve";
export { FounderWorkflowShowcase } from "@/modules/marketing/founder-workflow-showcase";
export { FounderCreatorSpotlight } from "@/modules/marketing/founder-creator-spotlight";
export { FounderValuesTimeline } from "@/modules/marketing/founder-values-timeline";
export { ContactSection } from "@/modules/marketing/contact-section";
export {
  contactRepository,
  marketingContentRepository,
} from "@/modules/marketing/repository";
export {
  useContactMutation,
  useFounderProfileQuery,
  useFreeToolsQuery,
  useCostComparisonQuery,
} from "@/modules/marketing/hooks";
export {
  contactInquirySchema,
  contactResponseSchema,
  founderProfileSchema,
  freeToolsSchema,
  costComparisonSchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
  type FounderProfileData,
  type FreeToolsData,
  type CostComparisonData,
} from "@/modules/marketing/schema";
