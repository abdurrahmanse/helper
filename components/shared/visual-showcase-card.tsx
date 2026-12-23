"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface VisualShowcaseCardProps {
  href: string;
  imageSrc: string;
  imageAlt: string;
  topLeft?: React.ReactNode;
  topRight?: React.ReactNode;
  bottomLeft?: React.ReactNode;
  hoverBorder?: "accent" | "teal";
  onMouseEnter?: () => void;
  className?: string;
  children: React.ReactNode;
}

export function VisualShowcaseCard({
  href,
  imageSrc,
  imageAlt,
  topLeft,
  topRight,
  bottomLeft,
  hoverBorder = "accent",
  onMouseEnter,
  className,
  children,
}: VisualShowcaseCardProps) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        hoverBorder === "teal"
          ? "hover:border-brand-teal/40"
          : "hover:border-accent/40",
        className
      )}
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        {topLeft && <div className="absolute left-3.5 top-3.5">{topLeft}</div>}
        {topRight && <div className="absolute right-3.5 top-3.5">{topRight}</div>}

        <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
          <div className="min-w-0 flex-1">{bottomLeft}</div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {children}
    </Link>
  );
}
