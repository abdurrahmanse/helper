import { ShieldAlert } from "lucide-react";

export function FooterDisclaimer({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p>{text}</p>
    </div>
  );
}
