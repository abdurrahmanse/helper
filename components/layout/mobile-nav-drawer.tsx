"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Menu } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { useLocale } from "@/providers/locale-provider";
import { NavIcon } from "@/components/layout/nav-icon";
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
  const { locale } = useLocale();

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>HELPER</DrawerTitle>
        <DrawerDescription>
          {locale === "bn"
            ? "গ্লোবাল ক্যারিয়ার গাইড।"
            : "Your Guide to Global Careers."}
        </DrawerDescription>
        <nav className="mt-5 flex flex-col gap-2">
          {mainNavItems.map((item) => (
            <DrawerClose asChild key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <NavIcon name={item.icon} className="h-4 w-4 text-primary" />
                {locale === "bn" ? item.labelBn : item.label}
              </Link>
            </DrawerClose>
          ))}
          <DrawerClose asChild>
            <Button asChild size="lg" className="mt-2 w-full rounded-full">
              <Link href="/contact">
                <Mail className="h-4 w-4" />
                {locale === "bn" ? "যোগাযোগ করুন" : "Contact Desk"}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </DrawerClose>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
