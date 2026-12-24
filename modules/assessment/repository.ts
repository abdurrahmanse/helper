import { API_ENDPOINTS } from "@/config/endpoints";
import { apiPost, hasRemoteApi } from "@/lib/api-client";
import { submitAssessmentAction } from "@/modules/assessment/actions";
import {
  assessmentResponseSchema,
  type AssessmentActionResult,
  type AssessmentFormValues,
} from "@/modules/assessment/schema";

export const assessmentRepository = {
  async submit(
    payload: AssessmentFormValues
  ): Promise<AssessmentActionResult> {
    if (hasRemoteApi) {
      return apiPost(
        API_ENDPOINTS.assessments.create,
        payload,
        assessmentResponseSchema
      );
    }
    const result = await submitAssessmentAction(payload);
    return assessmentResponseSchema.parse(result);
  },
};
