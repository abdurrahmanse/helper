"use client";

import * as React from "react";
import type { AnimatedMetricValueProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

function toAsciiDigits(str: string): string {
  return str.replace(/[০-৯]/g, (ch) => String(BN_DIGITS.indexOf(ch)));
}

function toBanglaDigits(str: string): string {
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function parseMetric(raw: string) {
  const isBangla = /[০-৯]/.test(raw);
  const ascii = toAsciiDigits(raw);
  const match = ascii.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const target = Number(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

  return { prefix, target, decimals, suffix, isBangla };
}

export function AnimatedMetricValue({
  value,
  durationMs = 1150,
  className,
}: AnimatedMetricValueProps) {
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    const parsed = parseMetric(value);
    if (!parsed) {
      setDisplay(value);
      return;
    }

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    const { prefix, target, decimals, suffix, isBangla } = parsed;
    // If the target is 0 (e.g. $0 / ০৳ broker fee), count DOWN from 15 → 0!
    const from = target === 0 ? 15 : 0;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Smooth easeOutExpo curve
      const eased = progress === 1 ? 1 : 1 - 2 ** (-10 * progress);
      const current = from + (target - from) * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      const localized = isBangla ? toBanglaDigits(formatted) : formatted;

      setDisplay(`${prefix}${localized}${suffix}`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return (
    <span className={cn("tabular-nums", className)} aria-label={value}>
      {display}
    </span>
  );
}
