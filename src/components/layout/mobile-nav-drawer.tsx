"use client";

import Link from "next/link";
import { Menu, ArrowUpRight } from "lucide-react";
import { mainNavItems } from "@/src/config/navigation";
import { Button } from "@/src/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/src/components/ui/drawer";

export function MobileNavDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>HELPER</DrawerTitle>
        <DrawerDescription>Your Guide to Global Careers.</DrawerDescription>
        <nav className="mt-5 flex flex-col gap-2">
          {mainNavItems.map((item) => (
            <DrawerClose asChild key={item.href}>
              <Link
                href={item.href}
                className="rounded-xl border border-border bg-background/60 px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {item.label}
              </Link>
            </DrawerClose>
          ))}
          <DrawerClose asChild>
            <Button asChild size="lg" className="mt-2 w-full">
              <Link href="/contact">
                Contact Desk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </DrawerClose>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
