"use client";

import Link from "next/link";
import { mainNavItems } from "@/config/navigation";
import { APP_ROUTES } from "@/constants";
import { NavIcon } from "@/components/layout/header/nav-icon";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

export function FooterNav({
  contactLabel,
  isBn,
}: {
  contactLabel: string;
  isBn: boolean;
}) {
  const items = [
    ...mainNavItems,
    {
      label: "Contact",
      labelBn: contactLabel,
      href: APP_ROUTES.contact,
      icon: "contact" as const,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4">
      <nav className="flex flex-wrap gap-3.5" aria-label="Footer">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <NavIcon name={item.icon} className="h-3.5 w-3.5 text-primary/80" />
            {isBn ? item.labelBn : item.label}
          </Link>
        ))}
      </nav>
      <SocialLinksBar
        variant="icons"
        className="sm:border-l sm:border-border sm:pl-4"
      />
    </div>
  );
}
