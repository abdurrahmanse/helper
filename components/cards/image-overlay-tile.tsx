import Image from "next/image";
import type { ImageOverlayTileProps } from "@/components/cards/types";
import { cn } from "@/lib/utils";

/**
 * Reusable captioned/badged image tile shared across
 * collages, banners, and founder visual grids.
 */
export function ImageOverlayTile({
  src,
  alt,
  sizes,
  preload = false,
  imageClassName,
  overlayClassName,
  children,
  className,
}: ImageOverlayTileProps) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-3xl bg-card", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        className={cn("object-cover", imageClassName)}
      />
      {overlayClassName && (
        <div className={cn("absolute inset-0", overlayClassName)} />
      )}
      {children}
    </div>
  );
}
