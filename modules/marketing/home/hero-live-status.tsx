"use client";

import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { useLiveClock, useMounted } from "@/hooks";
import { STALE_TIME } from "@/lib/api/query-config";
import {
  DEFAULT_VISITOR_LOCATION,
  fetchVisitorWeatherAndLocation,
  formatTimeZoneCity,
  getBrowserTimeZone,
  getWeatherMeta,
} from "@/lib/live-weather";
import { useLocale } from "@/providers/locale-provider";

export function HeroLiveStatus() {
  const mounted = useMounted();
  const { isBn } = useLocale();
  const now = useLiveClock();

  const { data: live } = useQuery({
    queryKey: ["visitor", "live-weather"] as const,
    queryFn: ({ signal }) => fetchVisitorWeatherAndLocation(signal),
    staleTime: STALE_TIME.static,
    retry: 1,
    enabled: mounted,
  });

  const timeZone =
    live?.timeZone ??
    (mounted ? getBrowserTimeZone() : DEFAULT_VISITOR_LOCATION.timeZone);
  const localeTag = isBn ? "bn-BD" : "en-US";

  const timeText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    : "--:--:--";

  const dateText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone,
        day: "numeric",
        month: "short",
      }).format(now)
    : "";

  const cityLabel = live
    ? live.city
    : mounted
      ? formatTimeZoneCity(timeZone)
      : isBn
        ? "ঢাকা"
        : "Dhaka";

  const weatherMeta = getWeatherMeta(live?.code ?? 1);
  const WeatherIcon = weatherMeta.icon;
  const formattedTemp =
    live !== undefined
      ? isBn
        ? `${new Intl.NumberFormat("bn-BD").format(live.temp)}°সে`
        : `${live.temp}°C`
      : isBn
        ? "--°সে"
        : "--°C";

  return (
    <div
      aria-label={
        isBn
          ? "আপনার লোকেশনের লাইভ সময় ও আবহাওয়া"
          : "Your local live time and weather"
      }
      className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-card px-4 py-2 text-xs font-semibold text-foreground sm:text-[13px]"
    >
      <span className="inline-flex items-center gap-1.5 text-primary">
        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>{cityLabel}</span>
      </span>

      <span aria-hidden="true" className="text-border">
        |
      </span>

      <span className="inline-flex items-center gap-1.5">
        <WeatherIcon
          className="h-3.5 w-3.5 text-brand-gold"
          aria-hidden="true"
        />
        <span className="font-mono font-bold tabular-nums">
          {formattedTemp}
        </span>
        <span className="text-muted-foreground">
          {isBn ? weatherMeta.bn : weatherMeta.en}
        </span>
      </span>

      <span aria-hidden="true" className="text-border">
        |
      </span>

      <span className="inline-flex items-center gap-1.5 font-mono font-bold tabular-nums">
        <span>{timeText}</span>
        {dateText && (
          <span className="font-sans font-semibold text-muted-foreground">
            • {dateText}
          </span>
        )}
      </span>
    </div>
  );
}
