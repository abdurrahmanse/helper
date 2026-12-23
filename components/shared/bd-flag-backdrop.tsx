import { cn } from "@/lib/utils";

interface BdFlagBackdropProps {
  variant?: "canvas" | "hero" | "banner" | "card";
  className?: string;
}

const variantClasses: Record<
  NonNullable<BdFlagBackdropProps["variant"]>,
  string
> = {
  canvas: "fixed inset-0 -z-10 opacity-[0.085] dark:opacity-[0.13]",
  hero: "absolute inset-0 opacity-[0.17] dark:opacity-[0.18]",
  banner: "absolute inset-0 opacity-[0.14] dark:opacity-[0.16]",
  card: "absolute inset-0 opacity-[0.12] dark:opacity-[0.14]",
};

export function BdFlagBackdrop({
  variant = "hero",
  className,
}: BdFlagBackdropProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        "pointer-events-none h-full w-full select-none",
        variantClasses[variant],
        className
      )}
    >
      <rect width="1000" height="600" fill="#006A4E" fillOpacity="0.85" />
      <circle cx="450" cy="300" r="195" fill="#F42A41" />
    </svg>
  );
}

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
