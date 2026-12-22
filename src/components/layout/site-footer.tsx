import Link from "next/link";
import { MapPin, Mail, Phone, Clock, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { footerColumns } from "@/src/config/navigation";
import { BrandLogo } from "@/src/components/shared/brand-logo";
import { Container } from "@/src/components/shared/container";
import { Separator } from "@/src/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary/[0.03] dark:bg-card/60">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-sm font-medium text-primary">
              {siteConfig.tagline}
            </p>
            <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="space-y-2 pt-2 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {siteConfig.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-primary" />
                {siteConfig.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-primary" />
                {siteConfig.email}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-primary" />
                {siteConfig.officeHours}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((col) => (
              <div key={col.title} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="leading-relaxed">{siteConfig.disclaimer}</p>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.name} — {siteConfig.tagline} All rights reserved.
          </p>
          <p>
            Independent guidance &amp; application support • Zero middlemen.
          </p>
        </div>
      </Container>
    </footer>
  );
}
