"use client";

import Link from "next/link";
import { ClipboardCheck, FileText, Mail, ShieldAlert } from "lucide-react";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { siteConfig } from "@/config/site";
import { APP_ROUTES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

export function FooterBottomBar({
  copyright,
  cvToolLabel,
  docToolLabel,
}: {
  copyright: string;
  cvToolLabel: string;
  docToolLabel: string;
}) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-2 pt-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p className="inline-flex items-center gap-2">
        <BdFlagIcon />
        <span>{copyright}</span>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={APP_ROUTES.cvGuide}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
        >
          <FileText className="h-3.5 w-3.5 text-primary" />
          {cvToolLabel}
        </Link>
        <Link
          href={APP_ROUTES.documents}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
        >
          <ClipboardCheck className="h-3.5 w-3.5 text-primary" />
          {docToolLabel}
        </Link>
        <Link
          href={APP_ROUTES.legal}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
        >
          <ShieldAlert className="h-3.5 w-3.5 text-primary" />
          {t("common.legalPrivacy")}
        </Link>
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5 text-primary" />
          {siteConfig.email}
        </span>
      </div>
    </div>
  );
}
