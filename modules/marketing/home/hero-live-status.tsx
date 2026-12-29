"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  MapPin,
  Sun,
} from "lucide-react";
import { useMounted } from "@/hooks";
import { STALE_TIME } from "@/lib/api/query-config";
import { useLocale } from "@/providers/locale-provider";

const DEFAULT_LOCATION = {
  city: "Dhaka",
  country: "Bangladesh",
  latitude: 23.8103,
  longitude: 90.4125,
  timeZone: "Asia/Dhaka",
} as const;

const subscribeClock = (onTick: () => void) => {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
};
const getClockEpochSec = () => Math.floor(Date.now() / 1000);
const getServerEpochSec = () => 0;

function getBrowserTimeZone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      DEFAULT_LOCATION.timeZone
    );
  } catch {
    return DEFAULT_LOCATION.timeZone;
  }
}

function formatTimeZoneCity(tz: string): string {
  const parts = tz.split("/");
  return (parts[parts.length - 1] || DEFAULT_LOCATION.city).replace(/_/g, " ");
}

function getWeatherMeta(code: number) {
  if (code === 0) return { icon: Sun, en: "Clear", bn: "রোদ্রোজ্জ্বল" };
  if (code <= 3) return { icon: CloudSun, en: "Partly Cloudy", bn: "হালকা মেঘলা" };
  if (code <= 48) return { icon: CloudFog, en: "Misty", bn: "কুয়াশাচ্ছন্ন" };
  if (code <= 67 || (code >= 80 && code <= 82))
    return { icon: CloudRain, en: "Rainy", bn: "বৃষ্টি" };
  if (code >= 95)
    return { icon: CloudLightning, en: "Storm", bn: "বজ্রবৃষ্টি" };
  return { icon: Cloud, en: "Cloudy", bn: "মেঘলা" };
}

async function fetchVisitorWeatherAndLocation(signal?: AbortSignal) {
  const browserTz = getBrowserTimeZone();
  let city = formatTimeZoneCity(browserTz);
  let country = "";
  let latitude: number = DEFAULT_LOCATION.latitude;
  let longitude: number = DEFAULT_LOCATION.longitude;
  let timeZone = browserTz;

  try {
    const geoRes = await fetch("https://ipwho.is/", { signal });
    if (geoRes.ok) {
      const geo = (await geoRes.json()) as {
        success?: boolean;
        city?: string;
        country?: string;
        latitude?: number;
        longitude?: number;
        timezone?: { id?: string };
      };
      if (
        geo.success !== false &&
        typeof geo.latitude === "number" &&
        typeof geo.longitude === "number"
      ) {
        city = geo.city || city;
        country = geo.country || "";
        latitude = geo.latitude;
        longitude = geo.longitude;
        timeZone = geo.timezone?.id || browserTz;
      }
    }
  } catch {
    // Gracefully keep browser timezone + fallback coordinates
  }

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`;
  const weatherRes = await fetch(weatherUrl, { signal });
  if (!weatherRes.ok) throw new Error("Weather unavailable");

  const weatherJson = (await weatherRes.json()) as {
    current?: { temperature_2m?: number; weather_code?: number };
    timezone?: string;
  };

  return {
    city,
    country,
    timeZone: weatherJson.timezone || timeZone,
    temp: Math.round(weatherJson.current?.temperature_2m ?? 26),
    code: weatherJson.current?.weather_code ?? 1,
  };
}

export function HeroLiveStatus() {
  const mounted = useMounted();
  const { isBn } = useLocale();
  const epochSec = React.useSyncExternalStore(
    subscribeClock,
    getClockEpochSec,
    getServerEpochSec
  );

  const { data: live } = useQuery({
    queryKey: ["visitor", "live-weather"] as const,
    queryFn: ({ signal }) => fetchVisitorWeatherAndLocation(signal),
    staleTime: STALE_TIME.static,
    retry: 1,
    enabled: mounted,
  });

  const activeTimeZone = live?.timeZone ?? (mounted ? getBrowserTimeZone() : DEFAULT_LOCATION.timeZone);
  const now = epochSec > 0 ? new Date(epochSec * 1000) : null;
  const localeTag = isBn ? "bn-BD" : "en-US";

  const timeText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone: activeTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    : "--:--:--";

  const dateText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone: activeTimeZone,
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
      ? formatTimeZoneCity(activeTimeZone)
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
