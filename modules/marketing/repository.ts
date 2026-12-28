import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, apiPost, hasRemoteApi } from "@/lib/api-client";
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
  async getFounderProfile(locale: Locale): Promise<FounderProfileData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.profile.founder, founderProfileSchema, {
        params: { locale },
      });
    }
    return founderProfileSchema.parse(founderProfileData[locale]);
  },

  async getFreeTools(locale: Locale): Promise<FreeToolsData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.freeTools, freeToolsSchema, {
        params: { locale },
      });
    }
    return freeToolsSchema.parse(freeToolsShowcaseData[locale]);
  },

  async getCostComparison(locale: Locale): Promise<CostComparisonData> {
    if (hasRemoteApi) {
      return apiGet(
        API_ENDPOINTS.marketing.costComparison,
        costComparisonSchema,
        { params: { locale } }
      );
    }
    return costComparisonSchema.parse(legalVsBrokerData[locale]);
  },

  async getSupportConfig(): Promise<SupportConfigData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.support, supportConfigSchema);
    }
    return supportConfigSchema.parse(whatsappSupportData);
  },

  async getLegalContent(locale: Locale): Promise<LegalContentData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.legal, legalContentSchema, {
        params: { locale },
      });
    }
    return legalContentSchema.parse(legalPageContent[locale]);
  },

  async getMarqueeData(): Promise<MarqueeData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.marquee, marqueeDataSchema);
    }
    return marqueeDataSchema.parse({
      tickets: marqueeRouteTickets,
      skills: marqueeSkillTracks,
    });
  },

  async getSavingsRegions(): Promise<SavingsRegionsData> {
    if (hasRemoteApi) {
      return apiGet(
        API_ENDPOINTS.marketing.savingsCalculator,
        savingsRegionsSchema
      );
    }
    return savingsRegionsSchema.parse(savingsCalculatorRegions);
  },

  async getJourneyPages(): Promise<JourneyPagesData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.journey, journeyPagesSchema);
    }
    return journeyPagesSchema.parse(siteJourneyPages);
  },

  async getToolsUiCopy(locale: Locale): Promise<ToolsUiCopyData> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.marketing.toolsCopy, toolsUiCopySchema, {
        params: { locale },
      });
    }
    return toolsUiCopySchema.parse({
      savingsCalculator: toolsUiCopy.savingsCalculator[locale],
      documentTracker: toolsUiCopy.documentTracker[locale],
      scamChecker: toolsUiCopy.scamChecker[locale],
    });
  },
};
