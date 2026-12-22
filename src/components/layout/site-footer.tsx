import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { mainNavItems } from "@/src/config/navigation";
import { BrandLogo } from "@/src/components/shared/brand-logo";
import { Container } from "@/src/components/shared/container";
import { Separator } from "@/src/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <Container className="py-10 space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <BrandLogo />
            <p className="text-xs text-muted-foreground">
              {siteConfig.tagline} • Dhaka, Bangladesh
            </p>
          </div>

          <nav className="flex flex-wrap gap-4" aria-label="Footer">
            {[...mainNavItems, { label: "Contact", href: "/contact" }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 px-4 py-3 text-xs text-muted-foreground">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>{siteConfig.disclaimer}</p>
        </div>

        <Separator />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. Independent Career Guidance Profile.</p>
          <p>{siteConfig.email}</p>
        </div>
      </Container>
    </footer>
  );
}
