"use client";

import { Controller, type Control } from "react-hook-form";
import { Briefcase, CalendarClock, Globe2, ShieldCheck } from "lucide-react";
import type { AssessmentFormValues } from "@/modules/assessment/schema";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
        <div className="space-y-1.5">
          <Label className="inline-flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-primary" />
            {isBn ? "পেশা" : "Profession"}
          </Label>
          <Controller
            control={control}
            name="profession"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue
                    placeholder={isBn ? "পেশা নির্বাচন করুন" : "Select profession"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doctor">
                    {isBn ? "ডাক্তার (MBBS / FCPS)" : "Doctor (MBBS / FCPS)"}
                  </SelectItem>
                  <SelectItem value="nurse">
                    {isBn ? "রেজিস্টার্ড নার্স" : "Registered Nurse"}
                  </SelectItem>
                  <SelectItem value="allied-health">
                    {isBn ? "ফার্মাসিস্ট / ল্যাব টেক" : "Allied Health"}
                  </SelectItem>
                  <SelectItem value="engineer">
                    {isBn ? "ইঞ্জিনিয়ার" : "Engineer"}
                  </SelectItem>
                  <SelectItem value="software-it">
                    {isBn ? "আইটি ও সফটওয়্যার" : "Software / IT"}
                  </SelectItem>
                  <SelectItem value="hospitality">
                    {isBn ? "হসপিটালিটি / শেফ" : "Hospitality"}
                  </SelectItem>
                  <SelectItem value="skilled-trade">
                    {isBn ? "দক্ষ কারিগরি পেশা" : "Skilled Trade"}
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="inline-flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 text-accent" />
            {isBn ? "পছন্দের দেশ" : "Target Country"}
          </Label>
          <Controller
            control={control}
            name="targetCountry"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue
                    placeholder={isBn ? "দেশ নির্বাচন করুন" : "Select country"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Any Country">
                    {isBn ? "যেকোনো দেশ (ওপেন)" : "Any / Other Country"}
                  </SelectItem>
                  <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                  <SelectItem value="Germany">Germany</SelectItem>
                  <SelectItem value="UAE">UAE</SelectItem>
                  <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                  <SelectItem value="Japan">Japan</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-brand-gold" />
            {isBn ? "অভিজ্ঞতা" : "Experience"}
          </Label>
          <Controller
            control={control}
            name="experienceYears"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue
                    placeholder={isBn ? "অভিজ্ঞতা" : "Select experience"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-2">
                    {isBn ? "০ – ২ বছর" : "0 – 2 Years"}
                  </SelectItem>
                  <SelectItem value="3-5">
                    {isBn ? "৩ – ৫ বছর" : "3 – 5 Years"}
                  </SelectItem>
                  <SelectItem value="6-10">
                    {isBn ? "৬ – ১০ বছর" : "6 – 10 Years"}
                  </SelectItem>
                  <SelectItem value="10+">
                    {isBn ? "১০+ বছর" : "10+ Years"}
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>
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
          <p className="text-xs text-muted-foreground">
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
