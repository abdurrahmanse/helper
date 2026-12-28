"use client";

import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  FileBadge2,
  FileText,
  PlaneTakeoff,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { Container } from "@/components/shared/container";
import { marqueeRouteTickets, marqueeSkillTracks } from "@/data";
import { useI18n } from "@/providers/locale-provider";

const toneBadgeClasses = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  teal: "bg-brand-teal text-white",
  gold: "bg-brand-gold text-white",
  violet: "bg-brand-violet text-white",
} as const;

const toneSoftClasses = {
  primary: "bg-secondary text-primary",
  accent: "bg-accent/12 text-accent",
  teal: "bg-brand-teal-soft text-brand-teal",
  gold: "bg-brand-gold-soft text-brand-gold",
  violet: "bg-brand-violet-soft text-brand-violet",
} as const;

const skillIcons = {
  health: Stethoscope,
  cv: FileText,
  tech: Cpu,
  docs: FileBadge2,
  trades: Wrench,
  shield: ShieldCheck,
} as const;

export function LegalRoutesTicker() {
  const { isBn } = useI18n();
  const tickets = [...marqueeRouteTickets, ...marqueeRouteTickets];
  const skills = [...marqueeSkillTracks, ...marqueeSkillTracks];

  return (
    <section
      aria-label="Legal global career routes from Bangladesh"
      className="relative overflow-hidden bg-muted/65 py-6 sm:py-7"
    >
      {/* Editorial live corridor bar */}
      <Container className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <BdFlagIcon className="h-3 w-4" />
          <span>
            {isBn
              ? "বাংলাদেশ থেকে বিশ্বজুড়ে বৈধ চাকরির পথ"
              : "Direct Legal Corridors From Bangladesh"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 text-[11px] font-bold text-accent">
          <PlaneTakeoff className="h-3.5 w-3.5" />
          {isBn ? "০ টাকা দালাল খরচ • নিজেই আবেদন" : "$0 Broker Fee • Direct Apply"}
        </span>
      </Container>

      {/* Track 1: Boarding-pass style destination tickets (left scroll) */}
      <div className="space-y-3">
        <div className="animate-marquee flex w-max items-center gap-3">
          {tickets.map((item, idx) => (
            <Link
              key={`ticket-${item.code}-${idx}`}
              href={item.href}
              className="group inline-flex shrink-0 items-center gap-3 rounded-2xl bg-card px-3.5 py-2.5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-muted-foreground">
                <span>BD</span>
                <ArrowRight className="h-3 w-3 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${toneBadgeClasses[item.tone]}`}
                >
                  {item.code}
                </span>
              </span>

              <span className="font-display text-xs font-bold text-foreground sm:text-sm">
                {isBn ? item.labelBn : item.label}
              </span>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${toneSoftClasses[item.tone]}`}
              >
                {isBn ? item.tagBn : item.tag}
              </span>
            </Link>
          ))}
        </div>

        {/* Track 2: Counter-scrolling skill & legal pillar chips (right scroll) */}
        <div className="animate-marquee-reverse flex w-max items-center gap-3">
          {skills.map((skill, idx) => {
            const Icon = skillIcons[skill.icon];
            return (
              <Link
                key={`skill-${skill.label}-${idx}`}
                href={skill.href}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-xs font-bold text-foreground transition-colors hover:bg-card hover:text-primary"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${toneSoftClasses[skill.tone]}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span>{isBn ? skill.labelBn : skill.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
