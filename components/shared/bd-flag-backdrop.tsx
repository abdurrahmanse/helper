import { cn } from "@/lib/utils";

export type BdPattern = "flag" | "rivers" | "nakshi" | "sunburst" | "horizon";

interface BdFlagBackdropProps {
  variant?: "canvas" | "hero" | "banner" | "card";
  pattern?: BdPattern;
  className?: string;
}

const variantClasses: Record<
  NonNullable<BdFlagBackdropProps["variant"]>,
  string
> = {
  canvas: "fixed inset-0 -z-10 opacity-[0.045] dark:opacity-[0.07]",
  hero: "absolute inset-0 opacity-[0.16] dark:opacity-[0.18]",
  banner: "absolute inset-0 opacity-[0.14] dark:opacity-[0.16]",
  card: "absolute inset-0 opacity-[0.12] dark:opacity-[0.15]",
};

export function BdFlagBackdrop({
  variant = "hero",
  pattern = "flag",
  className,
}: BdFlagBackdropProps) {
  const baseClass = cn(
    "pointer-events-none h-full w-full select-none",
    variantClasses[variant],
    className
  );

  /* 1. Riverine Bangladesh (নদীমাতৃক বাংলাদেশ) */
  if (pattern === "rivers") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        className={baseClass}
      >
        <rect width="1200" height="500" fill="#006A4E" fillOpacity="0.18" />
        <circle cx="960" cy="140" r="105" fill="#F42A41" fillOpacity="0.85" />
        <path
          d="M0 320 C 240 240, 420 400, 680 310 C 900 235, 1050 360, 1200 290 L 1200 500 L 0 500 Z"
          fill="#006A4E"
          fillOpacity="0.55"
        />
        <path
          d="M0 390 C 260 320, 480 460, 760 385 C 960 330, 1090 430, 1200 375 L 1200 500 L 0 500 Z"
          fill="#006A4E"
          fillOpacity="0.85"
        />
        <path
          d="M0 280 C 260 205, 440 355, 700 270 C 920 198, 1060 310, 1200 248"
          fill="none"
          stroke="#C48B1C"
          strokeWidth="3"
          strokeDasharray="10 10"
          strokeOpacity="0.8"
        />
      </svg>
    );
  }

  /* 2. Nakshi Kantha Heritage Stitch Weave (নকশীকাঁথা মোটিফ) */
  if (pattern === "nakshi") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        className={baseClass}
      >
        <defs>
          <pattern
            id="bd-nakshi-weave"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M40 6 L74 40 L40 74 L6 40 Z"
              fill="none"
              stroke="#006A4E"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M40 20 L60 40 L40 60 L20 40 Z"
              fill="none"
              stroke="#C48B1C"
              strokeWidth="1.2"
            />
            <circle cx="40" cy="40" r="5" fill="#F42A41" />
            <circle cx="0" cy="0" r="3" fill="#006A4E" />
            <circle cx="80" cy="0" r="3" fill="#006A4E" />
            <circle cx="0" cy="80" r="3" fill="#006A4E" />
            <circle cx="80" cy="80" r="3" fill="#006A4E" />
          </pattern>
        </defs>
        <rect width="800" height="400" fill="url(#bd-nakshi-weave)" />
      </svg>
    );
  }

  /* 3. Rising Crimson Sun Rings (উদীয়মান লাল সূর্য) */
  if (pattern === "sunburst") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
        className={baseClass}
      >
        <rect width="1000" height="500" fill="#006A4E" fillOpacity="0.16" />
        <circle
          cx="840"
          cy="250"
          r="320"
          fill="none"
          stroke="#006A4E"
          strokeWidth="2"
          strokeDasharray="12 10"
        />
        <circle
          cx="840"
          cy="250"
          r="240"
          fill="none"
          stroke="#C48B1C"
          strokeWidth="2"
        />
        <circle cx="840" cy="250" r="155" fill="#F42A41" fillOpacity="0.9" />
        <circle
          cx="140"
          cy="440"
          r="190"
          fill="#006A4E"
          fillOpacity="0.45"
        />
      </svg>
    );
  }

  /* 4. Padma-Delta Architectural Horizon (সবুজ-লাল দিগন্ত) */
  if (pattern === "horizon") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid slice"
        className={baseClass}
      >
        <polygon points="0,400 0,250 520,400" fill="#006A4E" fillOpacity="0.55" />
        <polygon
          points="1200,400 1200,140 620,400"
          fill="#006A4E"
          fillOpacity="0.75"
        />
        <circle cx="1020" cy="110" r="78" fill="#F42A41" fillOpacity="0.88" />
        <line
          x1="0"
          y1="340"
          x2="1200"
          y2="210"
          stroke="#C48B1C"
          strokeWidth="2.5"
          strokeDasharray="8 8"
        />
      </svg>
    );
  }

  /* 5. Iconic National Flag (বাংলাদেশের জাতীয় পতাকা) */
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className={baseClass}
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
