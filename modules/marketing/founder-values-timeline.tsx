"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  HeartHandshake,
  KeyRound,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useFounderProfileQuery } from "@/modules/marketing/hooks";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, Section, SectionHeader } from "@/components/shared";

const principleVisuals = [
  {
    image: "/images/visual-healthcare.svg",
    icon: CheckCircle2,
    color: "text-brand-teal bg-brand-teal/12",
  },
  {
    image: "/images/visual-cv-passport.svg",
    icon: KeyRound,
    color: "text-accent bg-accent/12",
  },
  {
    image: "/images/hero-global-routes.svg",
    icon: HeartHandshake,
    color: "text-brand-gold bg-brand-gold/12",
  },
] as const;

export function FounderValuesTimeline() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: profile } = useFounderProfileQuery(locale);
  const t = profile.principles;
  const activeItem = t.items[activeIdx] ?? t.items[0];
  const activeVisual =
    principleVisuals[activeIdx % principleVisuals.length];

  return (
    <Section tone="muted" spacing="lg" containerClassName="space-y-12">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} align="center" />

      {/* Interactive Principle Tabs + Live Switching Visual Stage */}
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          {t.items.map((item, idx) => {
            const visual = principleVisuals[idx % principleVisuals.length];
            const Icon = visual.icon;
            const isActive = idx === activeIdx;

            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex flex-1 items-start gap-4 rounded-3xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "border-accent bg-card shadow-md"
                    : "border-border bg-card/65 hover:border-accent/40 hover:bg-card"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${visual.color}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-accent">
                      {item.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Visual Stage */}
        <div className="relative min-h-80 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-lg lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={activeVisual.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#080D16]/90 via-[#080D16]/30 to-transparent" />

              <div className="absolute inset-x-6 bottom-6 space-y-2 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-accent-foreground">
                  {activeItem.num}
                </span>
                <h3 className="font-display text-2xl font-bold">
                  {activeItem.title}
                </h3>
                <p className="max-w-lg text-sm text-white/85">
                  {activeItem.text}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Cinematic Background-Image Transparency Promise Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-xl">
        <Image
          src="/images/country-uk-europe.jpg"
          alt={t.promiseTitle}
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#090E17]/95 via-[#090E17]/80 to-[#090E17]/65" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 max-w-2xl">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-teal text-white shadow-md">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div className="space-y-1.5 text-white">
              <h3 className="font-display text-xl font-bold">
                {t.promiseTitle}
              </h3>
              <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                {t.promiseText}
              </p>
            </div>
          </div>

          <ActionButton href="/contact" variant="accent" size="lg" showArrow>
            <Send className="h-4 w-4" />
            {isBn ? "যোগাযোগ করুন" : "Contact Desk"}
          </ActionButton>
        </div>
      </div>
    </Section>
  );
}
