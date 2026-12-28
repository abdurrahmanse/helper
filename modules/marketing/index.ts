export { HeroSection } from "@/modules/marketing/home/hero-section";
export { LegalRoutesTicker } from "@/modules/marketing/home/legal-routes-ticker";
export { SavingsCalculatorCard } from "@/modules/marketing/home/savings-calculator-card";
export { ServicesSection } from "@/modules/marketing/home/services-section";
export { AboutUsSection } from "@/modules/marketing/home/about-us-section";
export { FreeToolsStrip } from "@/modules/marketing/home/free-tools-strip";
export { LegalVsBrokerCard } from "@/modules/marketing/home/legal-vs-broker-card";
export { FounderProfileHero } from "@/modules/marketing/founder/founder-profile-hero";
export { FounderHowIServe } from "@/modules/marketing/founder/founder-how-i-serve";
export { FounderWorkflowShowcase } from "@/modules/marketing/founder/founder-workflow-showcase";
export { FounderCreatorSpotlight } from "@/modules/marketing/founder/founder-creator-spotlight";
export { FounderValuesTimeline } from "@/modules/marketing/founder/founder-values-timeline";
export { ContactSection } from "@/modules/marketing/contact/contact-section";
export { LegalContentView } from "@/modules/marketing/legal/legal-content-view";
export {
  contactRepository,
  marketingContentRepository,
} from "@/modules/marketing/repository";
export {
  useContactMutation,
  useFounderProfileQuery,
  useFreeToolsQuery,
  useCostComparisonQuery,
  useSupportConfigQuery,
  useLegalContentQuery,
  useMarqueeDataQuery,
  useSavingsRegionsQuery,
  useJourneyPagesQuery,
  useToolsUiCopyQuery,
} from "@/modules/marketing/hooks";
export {
  useSiteCopyQuery,
  useServicesPageConfigQuery,
  useProfessionsPageConfigQuery,
  useDestinationsPageConfigQuery,
  useVideosPageConfigQuery,
  useDocumentsPageConfigQuery,
  useFounderVisualsQuery,
} from "@/modules/marketing/page-config-hooks";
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
