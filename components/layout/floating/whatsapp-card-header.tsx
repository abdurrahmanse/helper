"use client";

import Image from "next/image";
import { BadgeCheck, X } from "lucide-react";
import { APP_IMAGES } from "@/constants";

export function WhatsAppCardHeader({
  name,
  phoneDisplay,
  onClose,
}: {
  name: string;
  phoneDisplay: string;
  onClose: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 bg-[#006A4E] p-4 text-white">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-11 w-11 shrink-0">
          <Image
            src={APP_IMAGES.founderPortrait}
            alt={name}
            fill
            sizes="44px"
            className="rounded-full object-cover object-top ring-2 ring-white/80"
          />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-[#006A4E]" />
        </div>
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1 truncate font-display text-sm font-bold">
            {name}
            <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-300" />
          </p>
          <p className="truncate font-mono text-xs text-emerald-100">
            {phoneDisplay}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
