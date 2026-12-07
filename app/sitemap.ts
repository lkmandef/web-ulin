import type { MetadataRoute } from "next";
import { ULIN_CONFIG } from "@/lib/ulin-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${ULIN_CONFIG.siteUrl}/`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${ULIN_CONFIG.siteUrl}/portofolio`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
