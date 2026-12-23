"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import {
  assessmentSchema,
  type AssessmentFormValues,
} from "@/modules/assessment/schema";
import { useAssessmentMutation } from "@/modules/assessment/hooks";
import { AssessmentSuccessCard } from "@/modules/assessment/assessment-success-card";
import { AssessmentSelectFields } from "@/modules/assessment/assessment-select-fields";
import { ActionButton, FormField } from "@/components/shared";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AssessmentForm() {
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "+880 ",
      profession: "doctor",
      targetCountry: "United Kingdom",
      experienceYears: "3-5",
      hasValidPassport: true,
      notes: "",
    },
  });

  const { mutate, isPending } = useAssessmentMutation((refCode) => {
    setSubmittedRef(refCode);
    reset();
  });

  if (submittedRef) {
    return (
      <AssessmentSuccessCard
        referenceCode={submittedRef}
        onReset={() => setSubmittedRef(null)}
      />
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Free Career Readiness Assessment</CardTitle>
        <CardDescription>
          Share your profession and target destination for a personalized CV &amp;
          document roadmap.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit((v) => mutate(v))} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <FormField
              id="fullName"
              label="Full Name"
              error={errors.fullName?.message}
            >
              <Input
                id="fullName"
                placeholder="Dr. Farhana Rahman"
                {...register("fullName")}
              />
            </FormField>

            <FormField
              id="email"
              label="Email Address"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
              />
            </FormField>

            <FormField
              id="phone"
              label="Phone / WhatsApp"
              error={errors.phone?.message}
            >
              <Input
                id="phone"
                placeholder="+880 17XX-XXXXXX"
                {...register("phone")}
              />
            </FormField>
          </div>

          <AssessmentSelectFields control={control} />

          <FormField
            id="notes"
            label="Additional Context (Licenses, OET/IELTS, or questions)"
            error={errors.notes?.message}
          >
            <Textarea
              id="notes"
              placeholder="e.g., Passed OET Grade B, targeting NHS Trust roles..."
              {...register("notes")}
            />
          </FormField>

          <ActionButton
            type="submit"
            size="lg"
            className="w-full"
            loading={isPending}
            loadingText="Submitting..."
          >
            Request Personalized Roadmap
            <Send className="h-4 w-4" />
          </ActionButton>
        </form>
      </CardContent>
    </Card>
  );
}
