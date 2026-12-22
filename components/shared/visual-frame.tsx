import Image from "next/image";
import { cn } from "@/lib/utils";

interface VisualFrameProps {
  src: string;
  alt: string;
  badge?: string;
  caption?: string;
  aspect?: "video" | "wide" | "card" | "square";
  priority?: boolean;
  className?: string;
}

const aspectClasses = {
  video: "aspect-video",
  wide: "aspect-[16/10]",
  card: "aspect-[16/11]",
  square: "aspect-square",
} as const;

export function VisualFrame({
  src,
  alt,
  badge,
  caption,
  aspect = "wide",
  priority = false,
  className,
}: VisualFrameProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-secondary/40 shadow-sm",
        aspectClasses[aspect],
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        className={cn(
          "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]",
          src.includes("abdurrahman") && "object-top"
        )}
      />
      {(badge || caption) && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101f]/85 via-[#06101f]/35 to-transparent p-4">
          {badge && (
            <span className="inline-block rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0f2c59]">
              {badge}
            </span>
          )}
          {caption && (
            <p className="mt-1.5 text-sm font-semibold text-white leading-snug">
              {caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
