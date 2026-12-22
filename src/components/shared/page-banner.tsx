import { Badge } from "@/src/components/ui/badge";
import { VisualFrame } from "@/src/components/shared/visual-frame";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  imageBadge?: string;
  children?: React.ReactNode;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  imageBadge,
  children,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-12 sm:py-16">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className={imageSrc ? "lg:col-span-7 space-y-3" : "max-w-3xl space-y-3"}>
            <Badge variant="accent" className="uppercase tracking-wider text-[11px]">
              {eyebrow}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              {description}
            </p>
            {children && <div className="pt-2">{children}</div>}
          </div>

          {imageSrc && (
            <div className="lg:col-span-5">
              <VisualFrame
                src={imageSrc}
                alt={imageAlt ?? title}
                badge={imageBadge}
                aspect="video"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
