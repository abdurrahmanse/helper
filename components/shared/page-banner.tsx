"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  ChevronRight,
  Globe2,
  Home,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useLocale } from "@/providers/locale-provider";

interface PageBannerProps {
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

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-10 sm:py-14 lg:py-16">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Breadcrumb, Multi-Color Headline & Visual Chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={
                imageSrc ? "space-y-4 lg:col-span-7" : "max-w-3xl space-y-4"
              }
            >
              {/* Breadcrumb + Eyebrow row */}
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Home className="h-3 w-3" />
                  {isBn ? "হোম" : "Home"}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                  <Sparkles className="h-3 w-3 text-accent" />
                  {resolvedEyebrow}
                </span>
              </div>

              {/* Crisp solid headline */}
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {resolvedTitle}
              </h1>

              {/* Minimal 1-line description */}
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {resolvedDescription}
              </p>

              {/* 3-Tone Visual Trust Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-brand-teal/8 px-3 py-1 text-xs font-semibold text-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                  {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/8 px-3 py-1 text-xs font-semibold text-foreground">
                  <Globe2 className="h-3.5 w-3.5 text-accent" />
                  {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free Apply"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-semibold text-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-primary" />
                  {isBn ? "বাংলাদেশি ম্যানপাওয়ার" : "BD Manpower"}
                </span>
              </div>

              {children && <div className="pt-2">{children}</div>}
            </motion.div>

            {/* Right: Layered Creative Visual Showcase Frame */}
            {imageSrc && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.06 }}
                className="relative lg:col-span-5"
              >
                <div className="group relative aspect-16/10 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-lg">
                  <Image
                    src={imageSrc}
                    alt={imageAlt ?? resolvedTitle}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#080D16]/90 via-[#080D16]/20 to-transparent" />

                  {/* Top-left live glass badge */}
                  {resolvedBadge && (
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-background/92 px-3 py-1 text-[11px] font-bold text-foreground shadow-md backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                      {resolvedBadge}
                    </span>
                  )}

                  {/* Bottom floating verified desk strip */}
                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black/55 px-3 py-2 text-white backdrop-blur-md">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/40">
                        <Image
                          src="/images/abdurrahman.jpg"
                          alt="Abdur Rahman — HELPER"
                          fill
                          sizes="28px"
                          className="object-cover object-top"
                        />
                      </div>
                      <p className="truncate text-[11px] font-semibold text-white/95">
                        {isBn
                          ? "HELPER • বাংলাদেশি ম্যানপাওয়ার গাইড"
                          : "HELPER • BD Manpower Guide"}
                      </p>
                    </div>
                    <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
