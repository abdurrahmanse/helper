"use client";

import { MessageCircle, X } from "lucide-react";
import { useSupportConfigQuery } from "@/modules/marketing/hooks";

export function WhatsAppTriggerPill({
  open,
  isBn,
  onToggle,
}: {
  open: boolean;
  isBn: boolean;
  onToggle: () => void;
}) {
  const { data: support } = useSupportConfigQuery();
  const copy = isBn ? support.trigger.bn : support.trigger.en;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label={copy.ariaLabel}
      className="group relative inline-flex items-center gap-3 rounded-full bg-[#006A4E] py-2.5 pl-2.5 pr-5 text-left text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:gap-3.5 sm:py-3 sm:pl-3 sm:pr-6 cursor-pointer"
    >
      <span
        className="pointer-events-none absolute -inset-1.5 animate-pulse rounded-full bg-[#25D366]/25"
        aria-hidden="true"
      />
      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#052010] sm:h-13 sm:w-13">
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6 fill-current" />
        )}
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F42A41] opacity-80" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-[#F42A41] ring-2 ring-[#006A4E]" />
        </span>
      </span>
      <span className="relative z-10 flex flex-col leading-tight">
        <span className="font-display text-sm font-bold text-white sm:text-base">
          {copy.title}
        </span>
        <span className="font-mono text-[11px] font-semibold text-emerald-200 sm:text-xs">
          {copy.subtitle}
        </span>
      </span>
    </button>
  );
}
