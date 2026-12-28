"use client";

import { MarqueeTrack } from "@/components/shared/marquee-track";
import { RouteTicketTag } from "@/modules/marketing/home/route-ticket-tag";
import { SkillCapTag } from "@/modules/marketing/home/skill-cap-tag";
import { useMarqueeDataQuery } from "@/modules/marketing/hooks";
import { useI18n } from "@/providers/locale-provider";

export function LegalRoutesTicker() {
  const { isBn } = useI18n();
  const { data } = useMarqueeDataQuery();

  return (
    <section
      aria-label="Legal global career routes from Bangladesh"
      className="relative overflow-hidden"
    >
      <div className="bg-[#006A4E] py-3.5 text-white dark:bg-[#0D261D]">
        <MarqueeTrack>
          {data.tickets.map((item) => (
            <RouteTicketTag
              key={item.code}
              href={item.href}
              code={item.code}
              label={isBn ? item.labelBn : item.label}
              tag={isBn ? item.tagBn : item.tag}
            />
          ))}
        </MarqueeTrack>
      </div>

      <div className="bg-muted/70 py-4">
        <MarqueeTrack reverse>
          {data.skills.map((skill) => (
            <SkillCapTag
              key={skill.label}
              href={skill.href}
              label={isBn ? skill.labelBn : skill.label}
              icon={skill.icon}
              tone={skill.tone}
            />
          ))}
        </MarqueeTrack>
      </div>
    </section>
  );
}
