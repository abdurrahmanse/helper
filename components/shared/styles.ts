import { cva } from "class-variance-authority";
import type {
  BdFlagBackdropProps,
  BdPattern,
  PageBannerVariant,
} from "@/components/shared/types";

export const iconBoxVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-xl transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-primary",
        accent: "bg-accent/12 text-accent",
        teal: "bg-teal-soft text-teal",
        muted: "bg-muted text-muted-foreground",
      },
      size: {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  }
);

export const sectionVariants = cva("relative overflow-x-clip", {
  variants: {
    tone: {
      default: "bg-transparent",
      muted: "bg-muted/45",
      card: "bg-card/85",
      subtle: "bg-muted/30",
    },
    spacing: {
      sm: "py-12 sm:py-16",
      md: "py-16 sm:py-20",
      lg: "py-20 sm:py-24",
    },
  },
  defaultVariants: {
    tone: "default",
    spacing: "lg",
  },
});

export const loaderSizeClasses = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
} as const;

export const backdropVariantClasses: Record<
  NonNullable<BdFlagBackdropProps["variant"]>,
  string
> = {
  hero: "absolute inset-0 opacity-[0.16] dark:opacity-[0.18]",
  banner: "absolute inset-0 opacity-[0.14] dark:opacity-[0.16]",
  card: "absolute inset-0 opacity-[0.12] dark:opacity-[0.15]",
};

export const visualFrameAspectClasses = {
  video: "aspect-video",
  wide: "aspect-[16/10]",
  card: "aspect-[16/11]",
  square: "aspect-square",
} as const;

export const pageBannerVariantStyles: Record<
  PageBannerVariant,
  { bg: string; pattern: BdPattern; leftSpan: string; rightSpan: string }
> = {
  services: {
    bg: "bg-muted/40",
    pattern: "horizon",
    leftSpan: "lg:col-span-6",
    rightSpan: "lg:col-span-6",
  },
  professions: {
    bg: "bg-card",
    pattern: "sunburst",
    leftSpan: "lg:col-span-7",
    rightSpan: "lg:col-span-5",
  },
  destinations: {
    bg: "bg-muted/40",
    pattern: "rivers",
    leftSpan: "lg:col-span-6",
    rightSpan: "lg:col-span-6",
  },
  videos: {
    bg: "bg-card",
    pattern: "horizon",
    leftSpan: "lg:col-span-6",
    rightSpan: "lg:col-span-6",
  },
  contact: {
    bg: "bg-muted/40",
    pattern: "sunburst",
    leftSpan: "lg:col-span-7",
    rightSpan: "lg:col-span-5",
  },
  default: {
    bg: "bg-muted/40",
    pattern: "horizon",
    leftSpan: "lg:col-span-7",
    rightSpan: "lg:col-span-5",
  },
};
