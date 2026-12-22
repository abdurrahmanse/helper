"use client";

import Link from "next/link";
import {
  Briefcase,
  ClipboardCheck,
  FileText,
  Globe2,
  Home,
  Mail,
  PlaySquare,
  ShieldAlert,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { SocialLinksBar } from "@/components/shared/social-links-bar";
import { siteConfig } from "@/config/site";
import { mainNavItems, type NavIconName } from "@/config/navigation";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";

const footerIcons: Record<
  NavIconName | "contact",
  React.ComponentType<{ className?: string }>
> = {
  home: Home,
  videos: PlaySquare,
  services: Briefcase,
  professions: Stethoscope,
  destinations: Globe2,
  about: UserCheck,
  contact: Mail,
};

export function SiteFooter() {
  const { locale } = useLocale();
  const copy = getCopy(locale);

  return (
    <footer className="border-t border-border bg-card">
      <Container className="py-10 space-y-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <BrandLogo />
            <p className="text-xs text-muted-foreground">
              {copy.footer.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <nav className="flex flex-wrap gap-3.5" aria-label="Footer">
              {[
                ...mainNavItems,
                {
                  label: "Contact",
                  labelBn: copy.footer.contactLabel,
                  href: "/contact",
                  icon: "contact" as const,
                },
              ].map((item) => {
                const Icon = footerIcons[item.icon];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="h-3.5 w-3.5 text-primary/80" />
                    {locale === "bn" ? item.labelBn : item.label}
                  </Link>
                );
              })}
            </nav>

            <SocialLinksBar
              variant="icons"
              className="border-l border-border pl-4"
            />
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-muted/70 px-4 py-3 text-xs text-muted-foreground">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>{copy.about.disclaimer}</p>
        </div>

        <Separator />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/cv-guide"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-primary" />
              {copy.footer.cvTool}
            </Link>
            <Link
              href="/documents"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <ClipboardCheck className="h-3.5 w-3.5 text-primary" />
              {copy.footer.docTool}
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-primary" />
              {siteConfig.email}
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
