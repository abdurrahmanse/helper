import { Badge } from "@/src/components/ui/badge";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  children,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-14 sm:py-20">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="accent" className="uppercase tracking-wider text-[11px]">
            {eyebrow}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg leading-relaxed">
            {description}
          </p>
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
}
