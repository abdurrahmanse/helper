import { cn } from "@/lib/utils";

export function BdFlagIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 12"
      className={cn(
        "inline-block h-3.5 w-5 shrink-0 rounded-[2px] shadow-2xs",
        className
      )}
    >
      <rect width="20" height="12" fill="#006A4E" />
      <circle cx="9" cy="6" r="3.8" fill="#F42A41" />
    </svg>
  );
}
