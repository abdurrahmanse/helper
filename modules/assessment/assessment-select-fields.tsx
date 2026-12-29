"use client";

import type * as React from "react";
import { Controller, type Control } from "react-hook-form";
import { Briefcase, CalendarClock, Globe2, ShieldCheck } from "lucide-react";
import type { AssessmentFormValues } from "@/modules/assessment/schema";
import {
  ASSESSMENT_COUNTRY_OPTIONS,
  ASSESSMENT_EXPERIENCE_OPTIONS,
  ASSESSMENT_PROFESSION_OPTIONS,
} from "@/modules/assessment/options";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function ControlledSelect({
  control,
  name,
  label,
  placeholder,
  icon,
  options,
  isBn,
}: {
  control: Control<AssessmentFormValues>;
  name: "profession" | "targetCountry" | "experienceYears";
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  options: readonly { value: string; en: string; bn: string }[];
  isBn: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="inline-flex items-center gap-1.5">
        {icon}
        {label}
      </Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {isBn ? opt.bn : opt.en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}

export function AssessmentSelectFields({
  control,
  isBn,
}: {
  control: Control<AssessmentFormValues>;
  isBn: boolean;
}) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        <ControlledSelect
          control={control}
          name="profession"
          label={isBn ? "পেশা" : "Profession"}
          placeholder={isBn ? "পেশা নির্বাচন করুন" : "Select profession"}
          icon={<Briefcase className="h-3.5 w-3.5 text-primary" />}
          options={ASSESSMENT_PROFESSION_OPTIONS}
          isBn={isBn}
        />
        <ControlledSelect
          control={control}
          name="targetCountry"
          label={isBn ? "পছন্দের দেশ" : "Target Country"}
          placeholder={isBn ? "দেশ নির্বাচন করুন" : "Select country"}
          icon={<Globe2 className="h-3.5 w-3.5 text-accent" />}
          options={ASSESSMENT_COUNTRY_OPTIONS}
          isBn={isBn}
        />
        <ControlledSelect
          control={control}
          name="experienceYears"
          label={isBn ? "অভিজ্ঞতা" : "Experience"}
          placeholder={isBn ? "অভিজ্ঞতা" : "Select experience"}
          icon={<CalendarClock className="h-3.5 w-3.5 text-brand-gold" />}
          options={ASSESSMENT_EXPERIENCE_OPTIONS}
          isBn={isBn}
        />
      </div>

      <div className="flex items-center justify-between gap-4 rounded-2xl bg-muted/60 px-4 py-3.5">
        <div className="space-y-0.5">
          <Label
            htmlFor="hasValidPassport"
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
          >
            <ShieldCheck className="h-4 w-4 text-primary" />
            {isBn ? "আমার বৈধ ই-পাসপোর্ট আছে" : "I hold a valid e-Passport"}
          </Label>
          <p className="text-sm text-muted-foreground">
            {isBn
              ? "না থাকলেও নতুন পাসপোর্ট ও সংশোধনে গাইড করা হয়।"
              : "We also guide new e-Passport & corrections."}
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
    </>
  );
}
