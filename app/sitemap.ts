import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { serviceItems } from "@/modules/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/videos", priority: 0.9 },
    { path: "/services", priority: 0.9 },
    { path: "/professions", priority: 0.85 },
    { path: "/destinations", priority: 0.85 },
    { path: "/about", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/cv-guide", priority: 0.75 },
    { path: "/documents", priority: 0.75 },
    { path: "/assessment", priority: 0.75 },
    { path: "/legal", priority: 0.5 },
  ];

  const serviceRoutes = serviceItems.map((item) => ({
    path: `/services/${item.id}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));
}
