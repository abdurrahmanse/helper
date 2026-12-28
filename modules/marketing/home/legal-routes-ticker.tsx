"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  FileBadge2,
  FileText,
  PlaneTakeoff,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { MarqueeTrack } from "@/components/shared/marquee-track";
import { marqueeRouteTickets, marqueeSkillTracks } from "@/data";
import { useI18n } from "@/providers/locale-provider";

const capColors = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  teal: "bg-brand-teal text-white",
  gold: "bg-brand-gold text-white",
  violet: "bg-brand-violet text-white",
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

  return (
    <section
      aria-label="Legal global career routes from Bangladesh"
      className="relative overflow-hidden"
    >
      {/* Band 1: Bold Flagship Kinetic Ribbon (Bangladesh Bottle Green + Crimson Sun Dots) */}
      <div className="bg-[#006A4E] py-3.5 text-white dark:bg-[#0D261D]">
        <MarqueeTrack>
          {marqueeRouteTickets.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className="group inline-flex shrink-0 items-center gap-4 px-5 transition-opacity hover:opacity-90"
            >
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
                <PlaneTakeoff className="h-3 w-3 text-emerald-300" />
                BD → {item.code}
              </span>

              <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-base">
                {isBn ? item.labelBn : item.label}
              </span>

              <span className="rounded-full bg-[#F42A41] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {isBn ? item.tagBn : item.tag}
              </span>

              {/* Signature Crimson Sun Divider */}
              <span
                className="ml-2 h-2 w-2 shrink-0 rounded-full bg-[#F42A41]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </MarqueeTrack>
      </div>

      {/* Band 2: Counter-Scrolling Split-Cap Interactive Editorial Tags */}
      <div className="bg-muted/70 py-4">
        <MarqueeTrack reverse>
          {marqueeSkillTracks.map((skill) => {
            const Icon = skillIcons[skill.icon];
            return (
              <Link
                key={skill.label}
                href={skill.href}
                className="group mr-3 inline-flex shrink-0 items-center overflow-hidden rounded-2xl bg-card transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center ${capColors[skill.tone]}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex items-center gap-2 px-3.5 py-2 font-display text-xs font-bold text-foreground sm:text-sm">
                  <span>{isBn ? skill.labelBn : skill.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </span>
              </Link>
            );
          })}
        </MarqueeTrack>
      </div>
    </section>
  );
}
