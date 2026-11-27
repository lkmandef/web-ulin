import type { MetadataRoute } from "next";
import { ULIN_CONFIG } from "@/lib/ulin-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${ULIN_CONFIG.siteUrl}/sitemap.xml`,
  };
}
