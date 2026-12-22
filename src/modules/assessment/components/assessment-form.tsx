"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import confetti from "canvas-confetti";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import {
  assessmentSchema,
  type AssessmentFormValues,
} from "@/src/modules/assessment/schema";
import { submitAssessmentAction } from "@/src/modules/assessment/actions";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";

export function AssessmentForm() {
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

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

  const onSubmit = (values: AssessmentFormValues) => {
    startTransition(async () => {
      const result = await submitAssessmentAction(values);
      if (result.ok && result.referenceCode) {
        setSubmittedRef(result.referenceCode);
        confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
        toast.success(result.message);
        reset();
      } else {
        toast.error(result.message);
      }
    });
  };

  if (submittedRef) {
    return (
      <Card className="border-primary/40 bg-secondary/30">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Assessment Request Received</CardTitle>
          <CardDescription>
            Save your reference code below — you can check status anytime via
            &ldquo;Track Case&rdquo; in the top bar.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Badge variant="default" className="px-4 py-1.5 font-mono text-base">
            {submittedRef}
          </Badge>
          <p className="max-w-md text-center text-sm text-muted-foreground">
            A dedicated facilitator will review your profession, document status,
            and target corridor within 24 business hours.
          </p>
          <Button variant="outline" onClick={() => setSubmittedRef(null)}>
            Submit Another Profile
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Free Overseas Career Readiness Assessment</CardTitle>
        <CardDescription>
          Tell us about your profession and target destination. We will prepare a
          personalized CV, passport, and application roadmap.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="Dr. Farhana Rahman"
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-xs text-destructive">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="farhana@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone / WhatsApp (Bangladesh)</Label>
              <Input id="phone" placeholder="+880 17XX-XXXXXX" {...register("phone")} />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Profession Category</Label>
              <Controller
                control={control}
                name="profession"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select profession" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="doctor">Doctor (MBBS / FCPS / MD)</SelectItem>
                      <SelectItem value="nurse">Registered Nurse / Midwife</SelectItem>
                      <SelectItem value="allied-health">Pharmacist / Allied Health</SelectItem>
                      <SelectItem value="engineer">Civil / Mechanical / Electrical Engineer</SelectItem>
                      <SelectItem value="software-it">Software / IT Specialist</SelectItem>
                      <SelectItem value="hospitality">Hospitality &amp; Culinary</SelectItem>
                      <SelectItem value="skilled-trade">Certified Skilled Trade / Caregiver</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Preferred Destination</Label>
              <Controller
                control={control}
                name="targetCountry"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                      <SelectItem value="Germany">Germany</SelectItem>
                      <SelectItem value="UAE">United Arab Emirates</SelectItem>
                      <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="Australia">Australia</SelectItem>
                      <SelectItem value="Japan">Japan</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label>Years of Experience</Label>
              <Controller
                control={control}
                name="experienceYears"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-2">0 – 2 Years</SelectItem>
                      <SelectItem value="3-5">3 – 5 Years</SelectItem>
                      <SelectItem value="6-10">6 – 10 Years</SelectItem>
                      <SelectItem value="10+">10+ Years</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-muted/50 px-4 py-3">
            <div className="space-y-0.5">
              <Label htmlFor="hasValidPassport" className="text-sm font-medium">
                I currently hold a valid e-Passport
              </Label>
              <p className="text-xs text-muted-foreground">
                No worries if not — we guide new e-Passport &amp; correction filings too.
              </p>
            </div>
            <Controller
              control={control}
              name="hasValidPassport"
              render={({ field }) => (
                <Switch
                  id="hasValidPassport"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">
              Additional Context (Licenses, OET/IELTS scores, or questions)
            </Label>
            <Textarea
              id="notes"
              placeholder="e.g., Passed OET Grade B, holding BMDC registration, targeting NHS Trust roles..."
              {...register("notes")}
            />
            {errors.notes && (
              <p className="text-xs text-destructive">{errors.notes.message}</p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting to Dhaka Desk...
              </>
            ) : (
              <>
                Request Personalized Roadmap
                <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
