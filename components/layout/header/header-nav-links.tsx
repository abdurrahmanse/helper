"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavItems } from "@/config/navigation";
import { NavIcon } from "@/components/layout/header/nav-icon";
import { useI18n } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

export function HeaderNavLinks() {
  const pathname = usePathname();
  const { localize } = useI18n();

  return (
    <nav
      className="hidden items-center gap-1 rounded-full bg-muted/70 p-1 lg:flex"
      aria-label="Primary"
    >
      {mainNavItems.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
              active
                ? "bg-primary font-semibold text-primary-foreground"
                : "text-foreground/90 hover:bg-secondary hover:text-primary"
            )}
          >
            <NavIcon name={item.icon} />
            <span>
              {localize(item as unknown as Record<string, unknown>, "label")}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
