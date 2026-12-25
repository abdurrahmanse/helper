"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MediaPosterCardProps } from "@/components/cards/types";
import { cn } from "@/lib/utils";

/**
 * Reusable full-bleed editorial media poster card shared across
 * Services, Professions, Destinations, and Founder showcase grids.
 */
export function MediaPosterCard({
  href,
  imageSrc,
  imageAlt,
  imageSizes,
  title,
  subtitle,
  topLeft,
  topRight,
  bottomMeta,
  overlayClassName = "bg-black/48",
  minHeightClassName = "min-h-76",
  className,
  onMouseEnter,
}: MediaPosterCardProps) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-[#0D1117] transition-transform duration-300 hover:-translate-y-1",
        minHeightClassName,
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes={imageSizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className={cn("absolute inset-0", overlayClassName)} />

      {(topLeft || topRight) && (
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
          {topLeft ?? <span />}
          {topRight}
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <h3 className="type-card text-white transition-colors group-hover:text-amber-200">
              {title}
            </h3>
            {subtitle && (
              <p className="line-clamp-2 text-xs text-white/80">{subtitle}</p>
            )}
            {bottomMeta && <div className="pt-1">{bottomMeta}</div>}
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0D1117] transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
