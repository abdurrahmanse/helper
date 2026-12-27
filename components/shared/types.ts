import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { ButtonProps } from "@/components/ui/types";
import type {
  iconBoxVariants,
  sectionVariants,
} from "@/components/shared/styles";

export type BdPattern = "flag" | "rivers" | "sunburst" | "horizon";

export type PageBannerVariant =
  | "default"
  | "services"
  | "professions"
  | "destinations"
  | "videos"
  | "contact";

export interface ActionButtonProps extends Omit<ButtonProps, "asChild"> {
  href?: string;
  external?: boolean;
  loading?: boolean;
  loadingText?: string;
  showArrow?: boolean;
  pill?: boolean;
}

export interface AppLoaderProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export interface BdFlagBackdropProps {
  variant?: "hero" | "banner" | "card";
  pattern?: BdPattern;
  className?: string;
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

export interface FilterPillsProps<T extends string> {
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export interface FormFieldProps {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}

export interface IconBoxProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof iconBoxVariants> {}

export interface PageBannerVisualProps {
  variant: PageBannerVariant;
  isBn: boolean;
  imageSrc?: string;
  imageAlt?: string;
  badge?: string;
}

export interface PageBannerProps {
  variant?: PageBannerVariant;
  eyebrow: string;
  eyebrowBn?: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageBadge?: string;
  imageBadgeBn?: string;
  children?: React.ReactNode;
}

export interface QueryBoundaryProps {
  isLoading: boolean;
  isError?: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

export interface SectionErrorBoundaryProps {
  children: React.ReactNode;
  onReset?: () => void;
  fallbackMessage?: string;
}

export interface SectionErrorBoundaryState {
  hasError: boolean;
}

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  containerClassName?: string;
}

export interface SocialLinksBarProps {
  variant?: "pills" | "icons";
  className?: string;
}

export interface VisualFrameProps {
  src: string;
  alt: string;
  badge?: string;
  caption?: string;
  aspect?: "video" | "wide" | "card" | "square";
  priority?: boolean;
  className?: string;
}

export interface RelatedPagesStripProps {
  routes: readonly import("@/data/pages/journey").JourneyPageKey[];
  title?: string;
  titleBn?: string;
  showHomeLink?: boolean;
}
