import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
} from "lucide-react";

export const DEFAULT_VISITOR_LOCATION = {
  city: "Dhaka",
  country: "Bangladesh",
  latitude: 23.8103,
  longitude: 90.4125,
  timeZone: "Asia/Dhaka",
} as const;

export function getBrowserTimeZone(): string {
  try {
    return (
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      DEFAULT_VISITOR_LOCATION.timeZone
    );
  } catch {
    return DEFAULT_VISITOR_LOCATION.timeZone;
  }
}

export function formatTimeZoneCity(tz: string): string {
  const parts = tz.split("/");
  return (parts[parts.length - 1] || DEFAULT_VISITOR_LOCATION.city).replace(
    /_/g,
    " "
  );
}

export function getWeatherMeta(code: number) {
  if (code === 0) return { icon: Sun, en: "Clear", bn: "রোদ্রোজ্জ্বল" };
  if (code <= 3) return { icon: CloudSun, en: "Partly Cloudy", bn: "হালকা মেঘলা" };
  if (code <= 48) return { icon: CloudFog, en: "Misty", bn: "কুয়াশাচ্ছন্ন" };
  if (code <= 67 || (code >= 80 && code <= 82))
    return { icon: CloudRain, en: "Rainy", bn: "বৃষ্টি" };
  if (code >= 95)
    return { icon: CloudLightning, en: "Storm", bn: "বজ্রবৃষ্টি" };
  return { icon: Cloud, en: "Cloudy", bn: "মেঘলা" };
}

export async function fetchVisitorWeatherAndLocation(signal?: AbortSignal) {
  const browserTz = getBrowserTimeZone();
  let city = formatTimeZoneCity(browserTz);
  let country = "";
  let latitude: number = DEFAULT_VISITOR_LOCATION.latitude;
  let longitude: number = DEFAULT_VISITOR_LOCATION.longitude;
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
