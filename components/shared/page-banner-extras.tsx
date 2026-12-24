"use client";

import {
  Clock,
  Cpu,
  FileCheck2,
  Globe2,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stamp,
  Stethoscope,
  TrendingUp,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { creatorChannels } from "@/modules/media/data";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import type { PageBannerVariant } from "@/components/shared/page-banner";

export function PageBannerExtras({
  variant,
  isBn,
}: {
  variant: PageBannerVariant;
  isBn: boolean;
}) {
  if (variant === "services") {
    return (
      <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3">
        <div className="rounded-2xl bg-card p-3 sm:p-3.5">
          <FileCheck2 className="h-4.5 w-4.5 text-brand-teal" />
          <p className="mt-2 font-display text-xl font-extrabold text-brand-teal">
            {isBn ? "৬টি" : "6"}
          </p>
          <p className="text-[11px] font-medium text-muted-foreground">
            {isBn ? "সার্ভিস ট্র্যাক" : "Service Tracks"}
          </p>
        </div>
        <div className="rounded-2xl bg-card p-3 sm:p-3.5">
          <ShieldCheck className="h-4.5 w-4.5 text-primary" />
          <p className="mt-2 font-display text-xl font-extrabold text-primary">
            {isBn ? "১০০%" : "100%"}
          </p>
          <p className="text-[11px] font-medium text-muted-foreground">
            {isBn ? "লিগ্যাল প্রসেস" : "Legal Process"}
          </p>
        </div>
        <div className="rounded-2xl bg-card p-3 sm:p-3.5">
          <Stamp className="h-4.5 w-4.5 text-accent" />
          <p className="mt-2 font-display text-xl font-extrabold text-accent">
            {isBn ? "০৳" : "$0"}
          </p>
          <p className="text-[11px] font-medium text-muted-foreground">
            {isBn ? "দালাল ফি" : "Broker Fees"}
          </p>
        </div>
      </div>
    );
  }

  if (variant === "professions") {
    const chips = [
      { icon: Stethoscope, label: isBn ? "ডাক্তার ও নার্স" : "Healthcare", color: "text-brand-teal bg-brand-teal-soft" },
      { icon: HardHat, label: isBn ? "ইঞ্জিনিয়ার" : "Engineering", color: "text-accent bg-accent/10" },
      { icon: Cpu, label: isBn ? "আইটি ও টেক" : "IT & Tech", color: "text-primary bg-primary/10" },
      { icon: UtensilsCrossed, label: isBn ? "হসপিটালিটি" : "Hospitality", color: "text-brand-gold bg-brand-gold/10" },
      { icon: Wrench, label: isBn ? "দক্ষ কারিগরি" : "Skilled Trades", color: "text-brand-violet bg-brand-violet/10" },
    ];
    return (
      <div className="flex flex-wrap gap-2 pt-1">
        {chips.map((c) => {
          const Icon = c.icon;
          return (
            <span
              key={c.label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${c.color}`}
            >
              <Icon className="h-3.5 w-3.5" />
              {c.label}
            </span>
          );
        })}
      </div>
    );
  }

  if (variant === "destinations") {
    const regions = [
      { label: isBn ? "ইউরোপ" : "Europe", color: "bg-primary/10 text-primary" },
      { label: isBn ? "মধ্যপ্রাচ্য" : "Middle East", color: "bg-accent/10 text-accent" },
      { label: isBn ? "উত্তর আমেরিকা" : "North America", color: "bg-brand-teal-soft text-brand-teal" },
      { label: isBn ? "এশিয়া-প্যাসিফিক" : "Asia-Pacific", color: "bg-brand-gold/10 text-brand-gold" },
      { label: isBn ? "+ যেকোনো দেশ" : "+ Any Country", color: "bg-brand-violet/10 text-brand-violet" },
    ];
    return (
      <div className="flex flex-wrap gap-2 pt-1">
        {regions.map((r) => (
          <span
            key={r.label}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${r.color}`}
          >
            <MapPin className="h-3 w-3" />
            {r.label}
          </span>
        ))}
      </div>
    );
  }

  if (variant === "videos") {
    return (
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={creatorChannels.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          <YoutubeIcon className="h-4 w-4" />
          {isBn ? "ইউটিউব চ্যানেল" : "YouTube Channel"}
        </a>
        <a
          href={creatorChannels.facebook.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          <FacebookIcon className="h-4 w-4" />
          {isBn ? "ফেসবুক পেজ" : "Facebook Page"}
        </a>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3.5 py-2 text-xs font-bold text-foreground">
          <TrendingUp className="h-3.5 w-3.5 text-brand-teal" />
          {isBn ? "১৭০K+ ভিউ" : "170K+ Views"}
        </span>
      </div>
    );
  }

  if (variant === "contact") {
    const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      "Hello HELPER, I would like guidance on legal overseas job applications."
    )}`;
    return (
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#006A4E] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4" />
          {isBn ? "সরাসরি হোয়াটসঅ্যাপ" : "Direct WhatsApp"}
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-xs font-bold text-foreground transition-colors hover:text-primary"
        >
          <Mail className="h-4 w-4 text-accent" />
          {siteConfig.email}
        </a>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3 py-1.5 text-xs font-semibold text-brand-teal">
          <Clock className="h-3.5 w-3.5" />
          {isBn ? "শনি – বৃহঃ" : "Sat – Thu"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3 py-1 text-xs font-semibold text-brand-teal">
        <ShieldCheck className="h-3.5 w-3.5" />
        {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
        <Globe2 className="h-3.5 w-3.5" />
        {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free"}
      </span>
    </div>
  );
}
