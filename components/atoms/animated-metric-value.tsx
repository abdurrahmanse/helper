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

/**
 * Zero-re-render, 60/120fps animated counter supporting both English (0-9)
 * and Bangla (০-৯) digits. Counts UP for positive values and DOWN from 15 → 0
 * for zero-fee badges ($0 / ০৳).
 */
export function AnimatedMetricValue({
  value,
  durationMs = 1150,
  className,
}: AnimatedMetricValueProps) {
  const spanRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const parsed = parseMetric(value);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!parsed || reduced) {
      el.textContent = value;
      return;
    }

    const { prefix, target, decimals, suffix, isBangla } = parsed;
    const from = target === 0 ? 15 : 0;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = progress === 1 ? 1 : 1 - 2 ** (-10 * progress);
      const current = from + (target - from) * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      const localized = isBangla ? toBanglaDigits(formatted) : formatted;

      el.textContent = `${prefix}${localized}${suffix}`;

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        el.textContent = value;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return (
    <span ref={spanRef} className={cn("tabular-nums", className)} aria-label={value}>
      {value}
    </span>
  );
}
