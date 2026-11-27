import type { MetadataRoute } from "next";
import { ULIN_CONFIG } from "@/lib/ulin-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${ULIN_CONFIG.brandName} - ${ULIN_CONFIG.tagline}`,
    short_name: ULIN_CONFIG.brandName,
    description:
      "Digital Solutions Studio di Banjarmasin untuk website, aplikasi web, dan undangan online.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f5f5",
    theme_color: "#111111",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
