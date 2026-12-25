"use client";

import Image from "next/image";
import { Send, ShieldCheck } from "lucide-react";
import { ActionButton } from "@/components/shared";

interface FounderPromiseBannerProps {
  title: string;
  text: string;
  isBn: boolean;
}

export function FounderPromiseBanner({
  title,
  text,
  isBn,
}: FounderPromiseBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0D1117]">
      <Image
        src="/images/country-uk-europe.jpg"
        alt={title}
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[#090E17]/75" />

      <div className="relative z-10 flex flex-col items-start justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-teal text-white">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div className="space-y-1.5 text-white">
            <h3 className="type-card text-white">{title}</h3>
            <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
              {text}
            </p>
          </div>
        </div>

        <ActionButton href="/contact" variant="accent" size="lg" showArrow>
          <Send className="h-4 w-4" />
          {isBn ? "যোগাযোগ করুন" : "Contact Desk"}
        </ActionButton>
      </div>
    </div>
  );
}
