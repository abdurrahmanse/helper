"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageSquareText, Phone, Send, User } from "lucide-react";
import {
  assessmentSchema,
  type AssessmentFormValues,
} from "@/modules/assessment/schema";
import { useAssessmentMutation } from "@/modules/assessment/hooks";
import { AssessmentSuccessCard } from "@/modules/assessment/assessment-success-card";
import { AssessmentSelectFields } from "@/modules/assessment/assessment-select-fields";
import { ActionButton, FormField } from "@/components/shared";
import { useLocale } from "@/providers/locale-provider";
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
  const { locale } = useLocale();
  const isBn = locale === "bn";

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
      targetCountry: "Any Country",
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
        <CardTitle className="type-section">
          {isBn ? "ফ্রি বিদেশ প্রস্তুতি যাচাই" : "Free Readiness Assessment"}
        </CardTitle>
        <CardDescription>
          {isBn
            ? "আপনার পেশা ও পছন্দের দেশ জানান—সঠিক লিগ্যাল গাইড পাবেন।"
            : "Share your profession & target country for a clear legal roadmap."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit((v) => mutate(v))} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <FormField
              id="fullName"
              label={isBn ? "আপনার নাম" : "Full Name"}
              icon={<User className="h-3.5 w-3.5 text-primary" />}
              error={errors.fullName?.message}
            >
              <Input
                id="fullName"
                placeholder={isBn ? "আপনার পুরো নাম" : "Your full name"}
                {...register("fullName")}
              />
            </FormField>

            <FormField
              id="email"
              label={isBn ? "ইমেইল" : "Email"}
              icon={<Mail className="h-3.5 w-3.5 text-accent" />}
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
              label={isBn ? "ফোন / হোয়াটসঅ্যাপ" : "Phone / WhatsApp"}
              icon={<Phone className="h-3.5 w-3.5 text-brand-teal" />}
              error={errors.phone?.message}
            >
              <Input
                id="phone"
                placeholder="+880 17XX-XXXXXX"
                {...register("phone")}
              />
            </FormField>
          </div>

          <AssessmentSelectFields control={control} isBn={isBn} />

          <FormField
            id="notes"
            label={isBn ? "সংক্ষিপ্ত তথ্য (ঐচ্ছিক)" : "Short Notes (Optional)"}
            icon={<MessageSquareText className="h-3.5 w-3.5 text-primary" />}
            error={errors.notes?.message}
          >
            <Textarea
              id="notes"
              placeholder={
                isBn
                  ? "পছন্দের দেশ, ভাষা বা ডকুমেন্ট নিয়ে কিছু লিখুন..."
                  : "Target country, language score, or questions..."
              }
              {...register("notes")}
            />
          </FormField>

          <ActionButton
            type="submit"
            size="lg"
            className="w-full"
            loading={isPending}
            loadingText={isBn ? "পাঠানো হচ্ছে..." : "Submitting..."}
          >
            {isBn ? "গাইডেন্স অনুরোধ পাঠান" : "Request Legal Roadmap"}
            <Send className="h-4 w-4" />
          </ActionButton>
        </form>
      </CardContent>
    </Card>
  );
}
