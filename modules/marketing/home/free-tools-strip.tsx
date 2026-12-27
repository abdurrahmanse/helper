"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, Compass, FileText } from "lucide-react";
import { useFreeToolsQuery } from "@/modules/marketing/hooks";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const toolIcons = {
  "file-text": { icon: FileText, bg: "bg-primary text-primary-foreground" },
  "clipboard-check": { icon: ClipboardCheck, bg: "bg-accent text-white" },
  compass: { icon: Compass, bg: "bg-brand-gold text-white" },
} as const;

export function FreeToolsStrip() {
  const { locale } = useLocale();
  const { data: t } = useFreeToolsQuery(locale);

  return (
    <Section id="tools" tone="muted" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.tools.map((tool, idx) => {
          const meta =
            toolIcons[tool.icon as keyof typeof toolIcons] ??
            toolIcons["file-text"];
          const Icon = meta.icon;

          return (
            <FadeIn key={tool.id} delay={idx * 0.06}>
              <Link
                href={tool.href}
                className="group relative flex h-full min-h-68 flex-col justify-end overflow-hidden rounded-3xl bg-[#0D1117] p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={tool.image}
                  alt={tool.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/55" />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${meta.bg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-card/95 px-3 py-1 text-[11px] font-bold text-foreground">
                    {tool.badge}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="type-card text-white">{tool.title}</h3>
                    <p className="mt-0.5 text-xs text-white/80">
                      {tool.caption}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#07130E] transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
