import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, apiPost, hasRemoteApi } from "@/lib/api-client";
import { founderProfileData } from "@/data/about-profile";
import {
  freeToolsShowcaseData,
  legalVsBrokerData,
} from "@/data/tools-comparison";
import type { Locale } from "@/stores";
import { submitContactInquiry } from "@/modules/marketing/actions";
import {
  contactResponseSchema,
  costComparisonSchema,
  founderProfileSchema,
  freeToolsSchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
  type CostComparisonData,
  type FounderProfileData,
  type FreeToolsData,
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
};
