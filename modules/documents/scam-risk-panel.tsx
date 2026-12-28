"use client";

import {
  AlertTriangle,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ActionButton } from "@/components/shared";
import { useToolsUiCopyQuery } from "@/modules/marketing/hooks";
import { useI18n } from "@/providers/locale-provider";

export function ScamRiskPanel({
  count,
  waHref,
}: {
  count: number;
  waHref: string;
  isBn?: boolean;
}) {
  const { locale } = useI18n();
  const { data: uiCopy } = useToolsUiCopyQuery(locale);
  const isHighRisk = count >= 2;
  const isCaution = count === 1;
  const copy = uiCopy.scamChecker;

  const title = isHighRisk
    ? copy.highRiskTitle
    : isCaution
      ? copy.cautionTitle
      : copy.safeTitle;

  const body = isHighRisk
    ? copy.highRiskBody
    : isCaution
      ? copy.cautionBody
      : copy.safeBody;

  return (
    <div className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-card p-6">
      <div className="space-y-3">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
            isHighRisk
              ? "bg-accent text-white"
              : isCaution
                ? "bg-brand-gold text-white"
                : "bg-primary text-primary-foreground"
          }`}
        >
          {isHighRisk ? (
            <ShieldAlert className="h-6 w-6" />
          ) : isCaution ? (
            <AlertTriangle className="h-6 w-6" />
          ) : (
            <ShieldCheck className="h-6 w-6" />
          )}
        </span>

        <h3 className="type-card text-foreground">{title}</h3>
        <p className="type-body">{body}</p>
      </div>

      <ActionButton
        href={waHref}
        external
        variant={isHighRisk ? "accent" : "default"}
        size="lg"
        className="w-full"
      >
        <MessageCircle className="h-4 w-4" />
        {copy.cta}
      </ActionButton>
    </div>
  );
}
