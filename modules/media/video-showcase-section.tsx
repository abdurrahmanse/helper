"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { creatorChannels } from "@/modules/media/data";
import { useVideosQuery } from "@/modules/media/hooks";
import { VideoCard } from "@/modules/media/video-card";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { VideoGridSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";

export function VideoShowcaseSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).videos;
  const { data: videos = [], isPending, isError, refetch } = useVideosQuery("all");

  return (
    <section
      id="videos"
      className="border-y border-border bg-muted/35 py-20 sm:py-24"
    >
      <Container className="space-y-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full gap-2"
            >
              <a
                href={creatorChannels.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <YoutubeIcon className="h-4 w-4 text-[#DC2626]" />
                {t.ytButton}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full gap-2"
            >
              <a
                href={creatorChannels.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                {t.fbButton}
              </a>
            </Button>
            <Button asChild size="sm" className="rounded-full">
              <Link href="/videos">
                {t.allVideos}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        <QueryBoundary
          isLoading={isPending}
          isError={isError}
          onRetry={() => refetch()}
          fallback={<VideoGridSkeleton count={4} />}
        >
          <div className="grid gap-6 md:grid-cols-2">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </QueryBoundary>
      </Container>
    </section>
  );
}
