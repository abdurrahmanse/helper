import { Badge } from "@/components/ui/badge";

export function CvBeforePreview() {
  return (
    <div className="mt-5 space-y-4 font-sans text-xs text-muted-foreground">
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 space-y-1.5">
        <p className="text-sm font-bold text-foreground">
          CURRICULUM VITAE OF MD. R. RAHMAN
        </p>
        <p>
          Father&apos;s Name: Md. Abdul Karim • Religion: Islam • Marital Status:
          Married • Blood Group: O+
        </p>
        <p className="text-[11px] font-medium text-destructive">
          ✗ Personal biodata violates UK/EU hiring compliance
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-1.5">
        <p className="font-bold text-foreground">WORK EXPERIENCE</p>
        <p>• Worked in hospital medicine ward doing patient duties.</p>
        <p className="text-[11px] font-medium text-destructive">
          ✗ No caseload metrics, audits, or exact dates
        </p>
      </div>
    </div>
  );
}

export function CvAfterPreview() {
  return (
    <div className="mt-5 space-y-4 text-xs">
      <div className="rounded-xl border border-primary/25 bg-secondary/50 p-4 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-foreground">
            Dr. Rafiqur Rahman, MBBS
          </p>
          <span className="font-mono text-[11px] font-semibold text-primary">
            GMC Eligible • OET Grade B • PLAB Passed
          </span>
        </div>
        <p className="text-muted-foreground">
          Internal Medicine Registrar • Health &amp; Care Worker Sponsorship Ready
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
        <p className="font-bold uppercase tracking-wider text-primary">
          Clinical Experience &amp; Impact
        </p>
        <p className="text-foreground">
          • Managed 28–35 acute inpatients daily in a 600-bed tertiary hospital
          (2022–Present).
        </p>
        <p className="text-foreground">
          • Completed 2 sepsis-6 audits, improving 1-hour antibiotic delivery
          from 64% to 91%.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-card p-4">
        {["ALS Certified", "Clinical Audit", "NHS Trac Ready", "BMDC Verified"].map(
          (kw) => (
            <Badge key={kw} variant="secondary" className="text-[11px]">
              {kw}
            </Badge>
          )
        )}
      </div>
    </div>
  );
}
