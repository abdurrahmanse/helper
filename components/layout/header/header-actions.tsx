"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Mail, Menu } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { LocaleToggle } from "@/components/layout/header/locale-toggle";
import { ThemeToggle } from "@/components/layout/header/theme-toggle";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

const MobileNavDrawer = dynamic(
  () =>
    import("@/components/layout/header/mobile-nav-drawer").then(
      (mod) => mod.MobileNavDrawer
    ),
  { ssr: false }
);

export function HeaderActions() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <LocaleToggle />
      <ThemeToggle />
      <ActionButton
        href={APP_ROUTES.contact}
        size="sm"
        showArrow
        className="hidden min-w-[112px] justify-center whitespace-nowrap px-4 sm:inline-flex"
      >
        <Mail className="h-3.5 w-3.5" />
        {t("common.contact")}
      </ActionButton>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setMenuOpen(true)}
        className="rounded-full lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>
      {menuOpen && (
        <MobileNavDrawer open={menuOpen} onOpenChange={setMenuOpen} />
      )}
    </div>
  );
}
