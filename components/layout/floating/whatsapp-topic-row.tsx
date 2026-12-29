"use client";

import { ArrowUpRight, FileBadge2, FileText, Globe2 } from "lucide-react";

const topicIcons = {
  cv: FileText,
  docs: FileBadge2,
  jobs: Globe2,
} as const;

export function WhatsAppTopicRow({
  id,
  href,
  label,
  tone,
  onSelect,
}: {
  id: keyof typeof topicIcons;
  href: string;
  label: string;
  tone: string;
  onSelect: () => void;
}) {
  const Icon = topicIcons[id];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onSelect}
      className="group flex items-center justify-between gap-2.5 rounded-2xl bg-muted/55 p-3.5 transition-colors hover:bg-secondary"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <span className="truncate text-sm font-bold text-foreground">
          {label}
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
    </a>
  );
}
