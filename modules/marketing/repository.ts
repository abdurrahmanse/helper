import { apiGet, apiPost, hasRemoteApi } from "@/lib/api-client";
import { officialPortalsData, type OfficialPortalItem } from "@/data/portals";
import { testimonialsData } from "@/data/testimonials";
import { submitContactInquiry } from "@/modules/marketing/actions";
import {
  contactResponseSchema,
  officialPortalListSchema,
  testimonialListSchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
  type TestimonialItem,
} from "@/modules/marketing/schema";

export const contactRepository = {
  async submit(payload: ContactInquiryInput): Promise<ContactInquiryResponse> {
    if (hasRemoteApi) {
      return apiPost("/inquiries", payload, contactResponseSchema);
    }
    const res = await submitContactInquiry(payload);
    return contactResponseSchema.parse(res);
  },
};

export const marketingRepository = {
  async getPortals(): Promise<OfficialPortalItem[]> {
    if (hasRemoteApi) {
      return apiGet("/portals", officialPortalListSchema);
    }
    return officialPortalListSchema.parse(officialPortalsData);
  },

  async getTestimonials(): Promise<TestimonialItem[]> {
    if (hasRemoteApi) {
      return apiGet("/testimonials", testimonialListSchema);
    }
    return testimonialListSchema.parse(testimonialsData);
  },
};
