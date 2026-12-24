import { API_ENDPOINTS } from "@/config/endpoints";
import { apiPost, hasRemoteApi } from "@/lib/api-client";
import { submitContactInquiry } from "@/modules/marketing/actions";
import {
  contactResponseSchema,
  type ContactInquiryInput,
  type ContactInquiryResponse,
} from "@/modules/marketing/schema";

export const contactRepository = {
  async submit(payload: ContactInquiryInput): Promise<ContactInquiryResponse> {
    if (hasRemoteApi) {
      return apiPost(API_ENDPOINTS.inquiries.create, payload, contactResponseSchema);
    }
    const res = await submitContactInquiry(payload);
    return contactResponseSchema.parse(res);
  },
};
