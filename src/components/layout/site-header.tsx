"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { mainNavItems } from "@/src/config/navigation";
import { cn } from "@/src/lib/utils";
import { BrandLogo } from "@/src/components/shared/brand-logo";
import { Container } from "@/src/components/shared/container";
import { Button } from "@/src/components/ui/button";
import { ThemeToggle } from "@/src/components/layout/theme-toggle";
import { CommandMenu } from "@/src/components/layout/command-menu";
import { CaseTrackerDialog } from "@/src/components/layout/case-tracker-dialog";
import { MobileNavDrawer } from "@/src/components/layout/mobile-nav-drawer";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <BrandLogo />
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {mainNavItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-secondary text-primary font-semibold"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <CommandMenu />
          <CaseTrackerDialog />
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/assessment">
              Start Assessment
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <MobileNavDrawer />
        </div>
      </Container>
    </header>
  );
}
