"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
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
        <DrawerTitle>Navigate HELPER</DrawerTitle>
        <DrawerDescription>
          Your Guide to Global Careers — independent guidance &amp; support.
        </DrawerDescription>
        <nav className="mt-5 flex flex-col gap-2">
          {mainNavItems.map((item) => (
            <DrawerClose asChild key={item.href}>
              <Link
                href={item.href}
                className="flex flex-col rounded-xl border border-border bg-background/60 px-4 py-3 transition-colors hover:bg-secondary"
              >
                <span className="text-sm font-semibold text-foreground">
                  {item.label}
                </span>
                {item.description && (
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                )}
              </Link>
            </DrawerClose>
          ))}
          <DrawerClose asChild>
            <Button asChild size="lg" className="mt-2 w-full">
              <Link href="/assessment">
                Free Readiness Check
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </DrawerClose>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
