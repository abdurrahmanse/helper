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
    live?.timeZone ?? (mounted ? getBrowserTimeZone() : DEFAULT_VISITOR_LOCATION.timeZone);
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
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(now)
    : isBn
      ? "লাইভ সময়"
      : "Live Time";

  const locationLabel = live
    ? live.country
      ? `${live.city}, ${live.country}`
      : live.city
    : mounted
      ? formatTimeZoneCity(timeZone)
      : isBn
        ? "ঢাকা, বাংলাদেশ"
        : "Dhaka, Bangladesh";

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
      aria-label={isBn ? "আপনার লোকেশনের লাইভ সময় ও আবহাওয়া" : "Your local live time and weather"}
      className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-card px-4 py-2.5"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-gold">
          <WeatherIcon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-sm font-bold text-foreground tabular-nums">
              {formattedTemp}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              • {isBn ? weatherMeta.bn : weatherMeta.en}
            </span>
          </div>
          <p className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
            <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
            {locationLabel}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 text-right">
        <div className="leading-tight">
          <p className="font-mono text-sm font-bold tracking-tight text-foreground tabular-nums">
            {timeText}
          </p>
          <p className="text-xs font-semibold text-muted-foreground">
            {dateText}
          </p>
        </div>
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
