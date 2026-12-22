"use client";

import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { creatorChannels } from "@/modules/media/data";

export function ChannelBanners({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <a
        href={creatorChannels.youtube.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#DC2626]/50"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DC2626]/10 text-[#DC2626]">
            <YoutubeIcon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">
              {creatorChannels.youtube.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {creatorChannels.youtube.focus}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-xs font-semibold text-[#DC2626]">
          {isBn ? "সাবস্ক্রাইব →" : "Subscribe →"}
        </span>
      </a>

      <a
        href={creatorChannels.facebook.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#1877F2]/50"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1877F2]/10 text-[#1877F2]">
            <FacebookIcon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">
              {creatorChannels.facebook.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {creatorChannels.facebook.focus}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-xs font-semibold text-[#1877F2]">
          {isBn ? "ফলো করুন →" : "Follow →"}
        </span>
      </a>
    </div>
  );
}
