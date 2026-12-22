"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Globe2,
  Home,
  Mail,
  Menu,
  PlaySquare,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { mainNavItems, type NavIconName } from "@/config/navigation";
import { useLocale } from "@/providers/locale-provider";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const navIcons: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  home: Home,
  videos: PlaySquare,
  services: Briefcase,
  professions: Stethoscope,
  destinations: Globe2,
  about: UserCheck,
};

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
        <DrawerDescription>Your Guide to Global Careers.</DrawerDescription>
        <nav className="mt-5 flex flex-col gap-2">
          {mainNavItems.map((item) => {
            const Icon = navIcons[item.icon];
            return (
              <DrawerClose asChild key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {locale === "bn" ? item.labelBn : item.label}
                </Link>
              </DrawerClose>
            );
          })}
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
