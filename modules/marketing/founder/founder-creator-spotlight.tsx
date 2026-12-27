"use client";

import { useFounderProfileQuery } from "@/modules/marketing/hooks";
import { useCreatorChannelsQuery } from "@/modules/media/hooks";
import { CreatorChannelCard } from "@/modules/marketing/founder/creator-channel-card";
import { CreatorImpactCard } from "@/modules/marketing/founder/creator-impact-card";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";
import { APP_IMAGES } from "@/constants";

export function FounderCreatorSpotlight() {
  const { locale, isBn } = useLocale();
  const { data: profile } = useFounderProfileQuery(locale);
  const { data: creatorChannels } = useCreatorChannelsQuery();
  const t = profile.creatorHub;

  return (
    <Section tone="default" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <FadeIn className="lg:col-span-4">
          <CreatorChannelCard
            href={creatorChannels.youtube.url}
            imageSrc={APP_IMAGES.countryGulfCanada}
            title={t.youtubeTitle}
            tag={t.youtubeTag}
            platform="youtube"
          />
        </FadeIn>

        <FadeIn delay={0.06} className="lg:col-span-4">
          <CreatorChannelCard
            href={creatorChannels.facebook.url}
            imageSrc={APP_IMAGES.engineeringTech}
            title={t.facebookTitle}
            tag={t.facebookTag}
            platform="facebook"
          />
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-4">
          <CreatorImpactCard
            title={t.impactTitle}
            subtitle={t.impactSub}
            metrics={profile.metrics}
            isBn={isBn}
          />
        </FadeIn>
      </div>
    </Section>
  );
}
