import { API_ENDPOINTS } from "@/config/endpoints";
import { apiPost, hasRemoteApi } from "@/lib/api-client";
import { createResource } from "@/lib/api/create-resource";
import {
  founderProfileData,
  freeToolsShowcaseData,
  legalPageContent,
  legalVsBrokerData,
  marqueeRouteTickets,
  marqueeSkillTracks,
  savingsCalculatorRegions,
  siteJourneyPages,
  toolsUiCopy,
  whatsappSupportData,
} from "@/data";
import type { Locale } from "@/stores";
import { submitContactInquiry } from "@/modules/marketing/actions";
import {
  contactResponseSchema,
  costComparisonSchema,
  founderProfileSchema,
  freeToolsSchema,
  journeyPagesSchema,
  legalContentSchema,
  marqueeDataSchema,
  savingsRegionsSchema,
  supportConfigSchema,
  toolsUiCopySchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
  type CostComparisonData,
  type FounderProfileData,
  type FreeToolsData,
  type JourneyPagesData,
  type LegalContentData,
  type MarqueeData,
  type SavingsRegionsData,
  type SupportConfigData,
  type ToolsUiCopyData,
} from "@/modules/marketing/schema";

const resolveLocale = (params?: Record<string, unknown>): Locale =>
  params?.locale === "en" ? "en" : "bn";

const fetchFounderProfile = createResource<FounderProfileData>({
  endpoint: API_ENDPOINTS.profile.founder,
  schema: founderProfileSchema,
  local: (params) => founderProfileData[resolveLocale(params)],
});

const fetchFreeTools = createResource<FreeToolsData>({
  endpoint: API_ENDPOINTS.marketing.freeTools,
  schema: freeToolsSchema,
  local: (params) => freeToolsShowcaseData[resolveLocale(params)],
});

const fetchCostComparison = createResource<CostComparisonData>({
  endpoint: API_ENDPOINTS.marketing.costComparison,
  schema: costComparisonSchema,
  local: (params) => legalVsBrokerData[resolveLocale(params)],
});

const fetchSupportConfig = createResource<SupportConfigData>({
  endpoint: API_ENDPOINTS.marketing.support,
  schema: supportConfigSchema,
  local: () => whatsappSupportData,
});

const fetchLegalContent = createResource<LegalContentData>({
  endpoint: API_ENDPOINTS.marketing.legal,
  schema: legalContentSchema,
  local: (params) => legalPageContent[resolveLocale(params)],
});

const fetchMarqueeData = createResource<MarqueeData>({
  endpoint: API_ENDPOINTS.marketing.marquee,
  schema: marqueeDataSchema,
  local: () => ({
    tickets: marqueeRouteTickets,
    skills: marqueeSkillTracks,
  }),
});

const fetchSavingsRegions = createResource<SavingsRegionsData>({
  endpoint: API_ENDPOINTS.marketing.savingsCalculator,
  schema: savingsRegionsSchema,
  local: () => savingsCalculatorRegions,
});

const fetchJourneyPages = createResource<JourneyPagesData>({
  endpoint: API_ENDPOINTS.marketing.journey,
  schema: journeyPagesSchema,
  local: () => siteJourneyPages,
});

const fetchToolsUiCopy = createResource<ToolsUiCopyData>({
  endpoint: API_ENDPOINTS.marketing.toolsCopy,
  schema: toolsUiCopySchema,
  local: (params) => {
    const locale = resolveLocale(params);
    return {
      savingsCalculator: toolsUiCopy.savingsCalculator[locale],
      documentTracker: toolsUiCopy.documentTracker[locale],
      scamChecker: toolsUiCopy.scamChecker[locale],
    };
  },
});

export const contactRepository = {
  async submit(payload: ContactInquiryInput): Promise<ContactInquiryResponse> {
    if (hasRemoteApi) {
      return apiPost(
        API_ENDPOINTS.inquiries.create,
        payload,
        contactResponseSchema
      );
    }
    const res = await submitContactInquiry(payload);
    return contactResponseSchema.parse(res);
  },
};

export const marketingContentRepository = {
  getFounderProfile: (locale: Locale, signal?: AbortSignal) =>
    fetchFounderProfile({ locale }, signal),

  getFreeTools: (locale: Locale, signal?: AbortSignal) =>
    fetchFreeTools({ locale }, signal),

  getCostComparison: (locale: Locale, signal?: AbortSignal) =>
    fetchCostComparison({ locale }, signal),

  getSupportConfig: (signal?: AbortSignal) =>
    fetchSupportConfig(undefined, signal),

  getLegalContent: (locale: Locale, signal?: AbortSignal) =>
    fetchLegalContent({ locale }, signal),

  getMarqueeData: (signal?: AbortSignal) =>
    fetchMarqueeData(undefined, signal),

  getSavingsRegions: (signal?: AbortSignal) =>
    fetchSavingsRegions(undefined, signal),

  getJourneyPages: (signal?: AbortSignal) =>
    fetchJourneyPages(undefined, signal),

  getToolsUiCopy: (locale: Locale, signal?: AbortSignal) =>
    fetchToolsUiCopy({ locale }, signal),
};
