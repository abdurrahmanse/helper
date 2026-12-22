"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Globe2,
  Home,
  Mail,
  PlaySquare,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { mainNavItems, type NavIconName } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LocaleToggle } from "@/components/layout/locale-toggle";
import { MobileNavDrawer } from "@/components/layout/mobile-nav-drawer";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { useLocale } from "@/providers/locale-provider";

const navIcons: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  home: Home,
  videos: PlaySquare,
  services: Briefcase,
  professions: Stethoscope,
  destinations: Globe2,
  about: UserCheck,
};

export function SiteHeader() {
  const pathname = usePathname();
  const { locale } = useLocale();

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between gap-4">
          <BrandLogo />

          <nav
            className="hidden lg:flex items-center gap-1 rounded-full border border-border/80 bg-card/90 p-1 shadow-xs"
            aria-label="Primary"
          >
            {mainNavItems.map((item) => {
              const Icon = navIcons[item.icon];
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "text-primary-foreground font-semibold"
                      : "text-foreground/75 hover:bg-secondary hover:text-primary"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    {locale === "bn" ? item.labelBn : item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LocaleToggle />
            <ThemeToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex rounded-full px-4">
              <Link href="/contact">
                <Mail className="h-3.5 w-3.5" />
                {locale === "bn" ? "যোগাযোগ" : "Contact"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <MobileNavDrawer />
          </div>
        </Container>
      </header>
    </>
  );
}
