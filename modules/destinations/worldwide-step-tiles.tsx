import { FileText, Globe2, PlaneTakeoff, Stamp } from "lucide-react";

const stepIconMap = {
  globe: { icon: Globe2, color: "text-brand-teal bg-brand-teal/10" },
  "file-text": { icon: FileText, color: "text-accent bg-accent/10" },
  stamp: { icon: Stamp, color: "text-brand-gold bg-brand-gold/10" },
  plane: { icon: PlaneTakeoff, color: "text-primary bg-primary/10" },
} as const;

export function WorldwideStepTiles({
  steps,
  isBn,
}: {
  steps: readonly {
    id: string;
    icon: string;
    title: string;
    titleBn: string;
    tag: string;
    tagBn: string;
  }[];
  isBn: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {steps.map((step) => {
        const meta =
          stepIconMap[step.icon as keyof typeof stepIconMap] ??
          stepIconMap.globe;
        const StepIcon = meta.icon;
        return (
          <div
            key={step.id}
            className="flex flex-col gap-2 rounded-2xl bg-muted/60 p-3.5"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${meta.color}`}
            >
              <StepIcon className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-sm font-bold leading-snug text-foreground">
                {isBn ? step.titleBn : step.title}
              </p>
              <p className="text-xs font-medium text-muted-foreground">
                {isBn ? step.tagBn : step.tag}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
