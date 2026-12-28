"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  FileBadge2,
  FileText,
  Globe2,
  Mail,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { APP_IMAGES, APP_ROUTES } from "@/constants";
import {
  useSupportConfigQuery,
  useTrackSupportEventMutation,
} from "@/modules/marketing/hooks";
import { buildWhatsAppUrl } from "@/lib/links";

const topicIcons = {
  cv: FileText,
  docs: FileBadge2,
  jobs: Globe2,
} as const;

export function WhatsAppSupportCard({
  isBn,
  onClose,
}: {
  isBn: boolean;
  onClose: () => void;
}) {
  const { data: support } = useSupportConfigQuery();
  const trackSupport = useTrackSupportEventMutation();
  const copy = isBn ? support.card.bn : support.card.en;

  return (
    <m.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="w-[min(calc(100vw-2rem),22.5rem)] overflow-hidden rounded-3xl bg-card ring-1 ring-border"
    >
      <div className="flex items-center justify-between gap-3 bg-[#006A4E] p-4 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-11 w-11 shrink-0">
            <Image
              src={APP_IMAGES.founderPortrait}
              alt={copy.name}
              fill
              sizes="44px"
              className="rounded-full object-cover object-top ring-2 ring-white/80"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-[#006A4E]" />
          </div>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1 truncate font-display text-sm font-bold">
              {copy.name}
              <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-300" />
            </p>
            <p className="truncate font-mono text-[11px] text-emerald-200">
              {support.phoneDisplay}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-2.5 p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {copy.prompt}
        </p>

        {support.quickTopics.map((topic) => {
          const Icon = topicIcons[topic.id];
          const href = buildWhatsAppUrl(isBn ? topic.msgBn : topic.msg);
          return (
            <a
              key={topic.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSupport.mutate({ channel: "whatsapp", topicId: topic.id })
              }
              className="group flex items-center justify-between gap-2.5 rounded-2xl bg-muted/55 p-3.5 transition-colors hover:bg-secondary"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${topic.tone}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                  {isBn ? topic.labelBn : topic.label}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
            </a>
          );
        })}

        <div className="flex items-center gap-2 pt-2">
          <a
            href={buildWhatsAppUrl(copy.defaultMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSupport.mutate({ channel: "whatsapp" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-[#052010] transition-transform hover:scale-[1.02] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            {copy.startChat}
          </a>
          <a
            href={support.phoneHref}
            aria-label={support.phoneDisplay}
            onClick={() => trackSupport.mutate({ channel: "phone" })}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Link
            href={APP_ROUTES.contact}
            onClick={() => {
              trackSupport.mutate({ channel: "contact" });
              onClose();
            }}
            aria-label="Contact"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </m.div>
  );
}
