"use client";

import { Mail } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { LocaleToggle } from "@/components/layout/header/locale-toggle";
import { ThemeToggle } from "@/components/layout/header/theme-toggle";
import { MobileNavDrawer } from "@/components/layout/header/mobile-nav-drawer";
import { APP_ROUTES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

export function HeaderActions() {
  const { t } = useI18n();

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
      <MobileNavDrawer />
    </div>
  );
}
