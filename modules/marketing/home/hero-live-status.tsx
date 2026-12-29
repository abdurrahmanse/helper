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

const DHAKA_WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,weather_code&timezone=Asia%2FDhaka";

const subscribeClock = (onTick: () => void) => {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
};
const getClockEpochSec = () => Math.floor(Date.now() / 1000);
const getServerEpochSec = () => 0;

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

async function fetchDhakaWeather(signal?: AbortSignal) {
  const res = await fetch(DHAKA_WEATHER_URL, { signal });
  if (!res.ok) throw new Error("Weather unavailable");
  const json = (await res.json()) as {
    current?: { temperature_2m?: number; weather_code?: number };
  };
  return {
    temp: Math.round(json.current?.temperature_2m ?? 26),
    code: json.current?.weather_code ?? 1,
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

  const { data: weather } = useQuery({
    queryKey: ["weather", "dhaka"] as const,
    queryFn: ({ signal }) => fetchDhakaWeather(signal),
    staleTime: STALE_TIME.static,
    retry: 1,
    enabled: mounted,
  });

  const now = epochSec > 0 ? new Date(epochSec * 1000) : null;
  const localeTag = isBn ? "bn-BD" : "en-US";
  const timeText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    : "--:--:--";

  const dateText = now
    ? new Intl.DateTimeFormat(localeTag, {
        timeZone: "Asia/Dhaka",
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(now)
    : isBn
      ? "ঢাকা, বাংলাদেশ"
      : "Dhaka, BD";

  const weatherMeta = getWeatherMeta(weather?.code ?? 1);
  const WeatherIcon = weatherMeta.icon;
  const formattedTemp =
    weather !== undefined
      ? isBn
        ? `${new Intl.NumberFormat("bn-BD").format(weather.temp)}°সে`
        : `${weather.temp}°C`
      : isBn
        ? "--°সে"
        : "--°C";

  return (
    <div
      aria-label={isBn ? "ঢাকার লাইভ সময় ও আবহাওয়া" : "Dhaka live time and weather"}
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
            {isBn ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}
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
