export type MessageKey =
  | "default"
  | "starter"
  | "business"
  | "custom"
  | "undangan";

export const ULIN_CONFIG = {
  brandName: "ULIN",
  wordmark: "ulin.",
  tagline: "Digital Solutions Studio",
  location: "Banjarmasin, Kalimantan Selatan",
  siteUrl: "https://ulin.web.id",
  portfolioUrl: "https://portofolio.ulin.web.id",
  whatsapp: "6285604537002",
  // Kosongkan jika tombol Telegram belum aktif ditampilkan di UI
  telegram: "",
  messages: {
    default: "Halo ULIN, saya ingin konsultasi pembuatan website.",
    starter: "Halo ULIN, saya tertarik paket Starter (Landing Page).",
    business: "Halo ULIN, saya tertarik paket Business (Company Profile).",
    custom: "Halo ULIN, saya ingin konsultasi sistem informasi / aplikasi web.",
    undangan: "Halo ULIN, saya ingin memesan undangan online.",
  } satisfies Record<MessageKey, string>,
} as const;

export function getWhatsAppUrl(key: MessageKey = "default"): string {
  const number = ULIN_CONFIG.whatsapp.replace(/\D/g, "");
  const message = ULIN_CONFIG.messages[key] ?? ULIN_CONFIG.messages.default;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${query}`;
}

export function getTelegramUrl(): string | null {
  const username = ULIN_CONFIG.telegram.trim().replace(/^@/, "");
  return username ? `https://t.me/${encodeURIComponent(username)}` : null;
}
