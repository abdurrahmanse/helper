"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Clock,
  Cpu,
  FileCheck2,
  Globe2,
  HardHat,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Stamp,
  Stethoscope,
  TrendingUp,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { creatorChannels } from "@/modules/media/data";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { useLocale } from "@/providers/locale-provider";

export type PageBannerVariant =
  | "default"
  | "services"
  | "professions"
  | "destinations"
  | "videos"
  | "contact";

interface PageBannerProps {
  variant?: PageBannerVariant;
  eyebrow: string;
  eyebrowBn?: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageBadge?: string;
  imageBadgeBn?: string;
  children?: React.ReactNode;
}

export function PageBanner({
  variant = "default",
  eyebrow,
  eyebrowBn,
  title,
  titleBn,
  description,
  descriptionBn,
  imageSrc,
  imageAlt,
  imageBadge,
  imageBadgeBn,
  children,
}: PageBannerProps) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const resolvedEyebrow = isBn && eyebrowBn ? eyebrowBn : eyebrow;
  const resolvedTitle = isBn && titleBn ? titleBn : title;
  const resolvedDescription =
    isBn && descriptionBn ? descriptionBn : description;
  const resolvedBadge = isBn && imageBadgeBn ? imageBadgeBn : imageBadge;

  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello HELPER, I would like guidance on legal overseas job applications."
  )}`;

  const breadcrumb = (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href="/"
        className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      >
        <Home className="h-3 w-3" />
        {isBn ? "হোম" : "Home"}
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/30 bg-brand-teal-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-teal">
        <Sparkles className="h-3 w-3 text-accent" />
        {resolvedEyebrow}
      </span>
    </div>
  );

  /* ── 1. SERVICES HERO: Asymmetric 3-Photo Bento Mosaic + Key Stats ── */
  if (variant === "services") {
    return (
      <section className="relative overflow-hidden border-b border-border bg-muted/40 py-12 sm:py-16">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
        <BdFlagBackdrop variant="banner" />
        <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5 lg:col-span-6"
            >
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {resolvedTitle}
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              {/* Solid multi-color stat tiles */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs">
                  <FileCheck2 className="h-4.5 w-4.5 text-brand-teal" />
                  <p className="mt-2 font-display text-xl font-extrabold text-brand-teal">
                    {isBn ? "৬টি" : "6"}
                  </p>
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {isBn ? "সার্ভিস ট্র্যাক" : "Service Tracks"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs">
                  <ShieldCheck className="h-4.5 w-4.5 text-primary" />
                  <p className="mt-2 font-display text-xl font-extrabold text-primary">
                    {isBn ? "১০০%" : "100%"}
                  </p>
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {isBn ? "লিগ্যাল প্রসেস" : "Legal Process"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs">
                  <Stamp className="h-4.5 w-4.5 text-accent" />
                  <p className="mt-2 font-display text-xl font-extrabold text-accent">
                    {isBn ? "০৳" : "$0"}
                  </p>
                  <p className="text-[11px] font-medium text-muted-foreground">
                    {isBn ? "দালাল ফি" : "Broker Fees"}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: 3-Photo Creative Mosaic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="grid grid-cols-12 gap-3 lg:col-span-6"
            >
              <div className="relative col-span-7 aspect-4/5 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-md">
                <Image
                  src="/images/cv-documents-desk.jpg"
                  alt="International CV and legal documents"
                  fill
                  preload
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  {isBn ? "ATS সিভি" : "ATS CV"}
                </span>
              </div>
              <div className="col-span-5 flex flex-col gap-3">
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                  <Image
                    src="/images/visual-cv-passport.svg"
                    alt="Passport and BMET legal clearance"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {isBn ? "পাসপোর্ট ও BMET" : "Passport & BMET"}
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                  <Image
                    src="/images/visual-direct-apply.svg"
                    alt="Direct overseas job applications"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {isBn ? "সরাসরি আবেদন" : "Direct Apply"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── 2. PROFESSIONS HERO: Editorial Magazine Header + Dual Visuals + 5 Profession Badges ── */
  if (variant === "professions") {
    const sectorChips = [
      { icon: Stethoscope, label: isBn ? "ডাক্তার ও নার্স" : "Healthcare", color: "text-brand-teal border-brand-teal/30 bg-brand-teal-soft" },
      { icon: HardHat, label: isBn ? "ইঞ্জিনিয়ার" : "Engineering", color: "text-accent border-accent/30 bg-accent/10" },
      { icon: Cpu, label: isBn ? "আইটি ও টেক" : "IT & Tech", color: "text-primary border-primary/30 bg-primary/10" },
      { icon: UtensilsCrossed, label: isBn ? "হসপিটালিটি" : "Hospitality", color: "text-brand-gold border-brand-gold/30 bg-brand-gold/10" },
      { icon: Wrench, label: isBn ? "দক্ষ কারিগরি" : "Skilled Trades", color: "text-brand-violet border-brand-violet/30 bg-brand-violet/10" },
    ];

    return (
      <section className="relative overflow-hidden border-b border-border bg-card py-12 sm:py-16">
        <BdFlagBackdrop variant="banner" />
        <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5 lg:col-span-7"
            >
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {resolvedTitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              {/* 5 Color-Coded Profession Icon Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {sectorChips.map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <span
                      key={chip.label}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold ${chip.color}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {chip.label}
                    </span>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Dual Staggered Profession Visuals */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="grid grid-cols-2 gap-3.5 lg:col-span-5"
            >
              <div className="relative aspect-3/4 overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
                <Image
                  src="/images/visual-healthcare.svg"
                  alt="Bangladeshi doctors and nurses abroad"
                  fill
                  preload
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-teal px-2.5 py-1 text-[10px] font-bold text-white">
                  <Stethoscope className="h-3 w-3" />
                  {isBn ? "হেলথকেয়ার" : "Healthcare"}
                </span>
              </div>
              <div className="relative mt-6 aspect-3/4 overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
                <Image
                  src="/images/engineering-tech.jpg"
                  alt="Bangladeshi engineers and skilled trades"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
                  <Briefcase className="h-3 w-3" />
                  {isBn ? "ইঞ্জিনিয়ারিং ও টেক" : "Eng & Tech"}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── 3. DESTINATIONS HERO: Open-World Global Atlas Split with Region Pills ── */
  if (variant === "destinations") {
    const regions = [
      { label: isBn ? "ইউরোপ" : "Europe", color: "bg-primary/10 text-primary border-primary/25" },
      { label: isBn ? "মধ্যপ্রাচ্য" : "Middle East", color: "bg-accent/10 text-accent border-accent/25" },
      { label: isBn ? "উত্তর আমেরিকা" : "North America", color: "bg-brand-teal-soft text-brand-teal border-brand-teal/25" },
      { label: isBn ? "এশিয়া-প্যাসিফিক" : "Asia-Pacific", color: "bg-brand-gold/10 text-brand-gold border-brand-gold/25" },
      { label: isBn ? "+ যেকোনো দেশ" : "+ Any Country", color: "bg-brand-violet/10 text-brand-violet border-brand-violet/25" },
    ];

    return (
      <section className="relative overflow-hidden border-b border-border bg-muted/40 py-12 sm:py-16">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
        <BdFlagBackdrop variant="banner" />
        <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5 lg:col-span-6"
            >
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {resolvedTitle}
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {regions.map((r) => (
                  <span
                    key={r.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${r.color}`}
                  >
                    <MapPin className="h-3 w-3" />
                    {r.label}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right: Panoramic Destination Frame + Floating 190+ Countries Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="relative lg:col-span-6"
            >
              <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-lg">
                <Image
                  src="/images/country-uk-europe.jpg"
                  alt="Worldwide open career destinations"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/35" />

                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-brand-teal px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                  <Globe2 className="h-4 w-4" />
                  {isBn ? "১৯০+ দেশ • কোনো সীমা নেই" : "190+ Countries • Open Worldwide"}
                </div>

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#0D1117]/85 px-4 py-3 text-white backdrop-blur-md">
                  <span className="inline-flex items-center gap-2 text-xs font-bold">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    {isBn ? "১০০% লিগ্যাল ও কম খরচে বিদেশ যাত্রা" : "100% Legal & Low-Cost Migration"}
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {isBn ? "সরাসরি গাইড" : "DIRECT GUIDE"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── 4. VIDEOS HERO: Cinema Creator Studio Header + YouTube/Facebook Direct Pills ── */
  if (variant === "videos") {
    return (
      <section className="relative overflow-hidden border-b border-border bg-card py-12 sm:py-16">
        <BdFlagBackdrop variant="banner" />
        <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5 lg:col-span-6"
            >
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {resolvedTitle}
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              {/* Direct YouTube & Facebook Solid Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={creatorChannels.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <YoutubeIcon className="h-4 w-4" />
                  {isBn ? "ইউটিউব চ্যানেল" : "YouTube Channel"}
                </a>
                <a
                  href={creatorChannels.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <FacebookIcon className="h-4 w-4" />
                  {isBn ? "ফেসবুক পেজ" : "Facebook Page"}
                </a>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3.5 py-2 text-xs font-bold text-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-brand-teal" />
                  {isBn ? "১৭০K+ ভিউ" : "170K+ Views"}
                </span>
              </div>
            </motion.div>

            {/* Right: Cinema Studio Preview Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-lg">
                <Image
                  src="/images/country-gulf-canada.jpg"
                  alt="HELPER YouTube and Facebook video studio"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  <Play className="h-3 w-3 fill-current" />
                  {isBn ? "ফ্রি ভিডিও গাইড" : "Free Video Guides"}
                </span>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0D1117] shadow-2xl">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── 5. CONTACT HERO: Direct Personal Desk Header with Instant WhatsApp/Email ── */
  if (variant === "contact") {
    return (
      <section className="relative overflow-hidden border-b border-border bg-muted/40 py-12 sm:py-16">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
        <BdFlagBackdrop variant="banner" />
        <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-5 lg:col-span-7"
            >
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {resolvedTitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15803d] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  {isBn ? "সরাসরি হোয়াটসঅ্যাপ" : "Direct WhatsApp"}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-bold text-foreground shadow-2xs transition-colors hover:border-primary hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  {siteConfig.email}
                </a>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal-soft px-3 py-1.5 text-xs font-semibold text-brand-teal">
                  <Clock className="h-3.5 w-3.5" />
                  {isBn ? "শনি – বৃহঃ" : "Sat – Thu"}
                </span>
              </div>
            </motion.div>

            {/* Right: Direct Founder Desk Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
                <Image
                  src="/images/hero-global-routes.svg"
                  alt="HELPER Bangladesh to Worldwide desk"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 p-3.5 shadow-md backdrop-blur-md">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-brand-teal">
                      <Image
                        src="/images/abdurrahman.jpg"
                        alt="Abdur Rahman — HELPER"
                        fill
                        sizes="40px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="inline-flex items-center gap-1 truncate text-xs font-bold text-foreground">
                        {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
                        <BadgeCheck className="h-3.5 w-3.5 text-brand-teal" />
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {isBn ? "ম্যানপাওয়ার গাইডেন্স ডেস্ক" : "Manpower Guidance Desk"}
                      </p>
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── DEFAULT HERO (/cv-guide, /documents, /assessment) ── */
  return (
    <section className="relative overflow-hidden border-b border-border bg-muted/40 py-10 sm:py-14">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
      <BdFlagBackdrop variant="banner" />
      <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className={imageSrc ? "space-y-4 lg:col-span-7" : "max-w-3xl space-y-4"}>
              {breadcrumb}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {resolvedTitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal-soft px-3 py-1 text-xs font-semibold text-brand-teal">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <Globe2 className="h-3.5 w-3.5" />
                  {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free"}
                </span>
              </div>
              {children && <div className="pt-2">{children}</div>}
            </div>

            {imageSrc && (
              <div className="lg:col-span-5">
                <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-md">
                  <Image
                    src={imageSrc}
                    alt={imageAlt ?? resolvedTitle}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  {resolvedBadge && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-card/95 px-3 py-1 text-[11px] font-bold text-foreground shadow-sm">
                      {resolvedBadge}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
