"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/providers/locale-provider";
import { NavIcon } from "@/components/layout/header/nav-icon";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function MobileNavDrawer() {
  const pathname = usePathname();
  const { locale } = useLocale();

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="inline-flex items-center gap-2">
          <span>HELPER</span>
          <BdFlagIcon />
        </DrawerTitle>
        <DrawerDescription>
          {locale === "bn"
            ? "দালাল ছাড়াই লিগ্যাল ও কম খরচে বিদেশ।"
            : "Legal, Low-Cost Global Careers."}
        </DrawerDescription>
        <nav className="mt-5 flex flex-col gap-2">
          {mainNavItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <DrawerClose asChild key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/60 text-foreground hover:bg-secondary"
                  )}
                >
                  <NavIcon
                    name={item.icon}
                    className={cn(
                      "h-4 w-4",
                      active ? "text-primary-foreground" : "text-primary"
                    )}
                  />
                  {locale === "bn" ? item.labelBn : item.label}
                </Link>
              </DrawerClose>
            );
          })}
          <DrawerClose asChild>
            <Button asChild size="lg" className="mt-2 w-full rounded-full">
              <Link href="/contact">
                <Mail className="h-4 w-4" />
                {locale === "bn" ? "যোগাযোগ করুন" : "Contact"}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </DrawerClose>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
