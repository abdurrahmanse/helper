import type * as React from "react";

export type AtomTone =
  | "teal"
  | "accent"
  | "primary"
  | "gold"
  | "violet"
  | "muted"
  | "glass"
  | "youtube"
  | "facebook";

export interface StatusPillProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  tone?: AtomTone;
  size?: "xs" | "sm";
  className?: string;
}

export interface StatTileProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  iconClassName?: string;
  valueClassName?: string;
  className?: string;
}

export interface FounderAvatarBadgeProps {
  name: string;
  subtitle: string;
  avatarSize?: "sm" | "md";
  leadingSubtitleIcon?: React.ReactNode;
  trailing?: React.ReactNode;
  className?: string;
}

export interface PlayButtonBadgeProps {
  size?: "md" | "lg";
  className?: string;
}

export interface ArrowCircleBadgeProps {
  size?: "sm" | "md";
  className?: string;
}

export interface PlatformBadgeProps {
  platform: "youtube" | "facebook";
  label?: string;
  className?: string;
}

export interface ChannelLinkButtonProps {
  platform: "youtube" | "facebook";
  href: string;
  label?: string;
  variant?: "pill" | "icon";
  size?: "sm" | "md";
  className?: string;
}

export interface BookmarkButtonProps {
  saved: boolean;
  isPending?: boolean;
  label: string;
  onToggle: () => void;
  className?: string;
}

export interface AnimatedMetricValueProps {
  value: string;
  durationMs?: number;
  className?: string;
}
