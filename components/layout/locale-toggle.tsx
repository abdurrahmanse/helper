"use client";

import { useLocale } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full bg-muted/80 p-0.5 text-[11px] font-semibold"
    >
      <button
        type="button"
        onClick={() => setLocale("bn")}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors cursor-pointer",
          locale === "bn"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors cursor-pointer",
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
    </div>
  );
}
