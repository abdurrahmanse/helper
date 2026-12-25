"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

export function ContactCopyRow({
  icon,
  label,
  copied,
  onCopy,
}: {
  icon: React.ReactNode;
  label: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-background/70 hover:text-foreground cursor-pointer"
    >
      <span className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-brand-teal" />
      ) : (
        <Copy className="h-3.5 w-3.5 opacity-60" />
      )}
    </button>
  );
}
