"use client";

import { Controller, type Control } from "react-hook-form";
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
}: {
  control: Control<AssessmentFormValues>;
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label>Profession</Label>
          <Controller
            control={control}
            name="profession"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select profession" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doctor">Doctor (MBBS / FCPS)</SelectItem>
                  <SelectItem value="nurse">Registered Nurse</SelectItem>
                  <SelectItem value="allied-health">Allied Health</SelectItem>
                  <SelectItem value="engineer">Engineer</SelectItem>
                  <SelectItem value="software-it">Software / IT</SelectItem>
                  <SelectItem value="hospitality">Hospitality</SelectItem>
                  <SelectItem value="skilled-trade">Skilled Trade</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Target Country</Label>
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
          <Label>Experience</Label>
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
            I hold a valid e-Passport
          </Label>
          <p className="text-xs text-muted-foreground">
            We also guide new passport &amp; correction filings.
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
