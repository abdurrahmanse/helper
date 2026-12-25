import type * as React from "react";
import type { BdPattern } from "@/components/shared/types";

export interface MediaPosterCardProps {
  href: string;
  imageSrc: string;
  imageAlt: string;
  imageSizes: string;
  title: string;
  subtitle?: string;
  topLeft?: React.ReactNode;
  topRight?: React.ReactNode;
  bottomMeta?: React.ReactNode;
  overlayClassName?: string;
  minHeightClassName?: string;
  className?: string;
  onMouseEnter?: () => void;
}

export interface ChecklistCardProps {
  title: string;
  items: readonly string[];
  variant: "positive" | "negative";
  leadingIcon?: React.ReactNode;
  backdropPattern?: BdPattern;
  className?: string;
}

export interface ImageOverlayTileProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  imageClassName?: string;
  overlayClassName?: string;
  children?: React.ReactNode;
  className?: string;
}
