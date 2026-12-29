"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { APP_ROUTES } from "@/constants";
import {
  useSupportConfigQuery,
  useTrackSupportEventMutation,
} from "@/modules/marketing/hooks";
import { buildWhatsAppUrl } from "@/lib/links";
import { WhatsAppCardHeader } from "@/components/layout/floating/whatsapp-card-header";
import { WhatsAppTopicRow } from "@/components/layout/floating/whatsapp-topic-row";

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
    <div className="w-[min(calc(100vw-2rem),22.5rem)] overflow-hidden rounded-3xl bg-card ring-1 ring-border">
      <WhatsAppCardHeader
        name={copy.name}
        phoneDisplay={support.phoneDisplay}
        onClose={onClose}
      />

      <div className="space-y-2.5 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {copy.prompt}
        </p>

        {support.quickTopics.map((topic) => (
          <WhatsAppTopicRow
            key={topic.id}
            id={topic.id}
            href={buildWhatsAppUrl(isBn ? topic.msgBn : topic.msg)}
            label={isBn ? topic.labelBn : topic.label}
            tone={topic.tone}
            onSelect={() =>
              trackSupport.mutate({ channel: "whatsapp", topicId: topic.id })
            }
          />
        ))}

        <div className="flex items-center gap-2 pt-2">
          <a
            href={buildWhatsAppUrl(copy.defaultMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSupport.mutate({ channel: "whatsapp" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#052010] transition-transform hover:scale-[1.02]"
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
    </div>
  );
}
