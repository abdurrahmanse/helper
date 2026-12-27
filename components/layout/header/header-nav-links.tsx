"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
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
              "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              active
                ? "font-semibold text-primary-foreground"
                : "text-foreground/75 hover:bg-secondary hover:text-primary"
            )}
          >
            {active && (
              <motion.span
                layoutId="active-nav-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 z-0 rounded-full bg-primary shadow-xs"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <NavIcon name={item.icon} />
              {localize(item as unknown as Record<string, unknown>, "label")}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
