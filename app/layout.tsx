import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { ULIN_CONFIG } from "@/lib/ulin-config";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f5",
};

export const metadata: Metadata = {
  metadataBase: new URL(ULIN_CONFIG.siteUrl),
  title: "ULIN | Digital Solutions Studio",
  description:
    "ULIN Digital Solutions Studio di Banjarmasin: pembuatan website, landing page, company profile, sistem informasi/aplikasi web, dan undangan online.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: ULIN_CONFIG.brandName,
    title: "ULIN | Digital Solutions Studio",
    description:
      "Membantu UMKM dan bisnis lokal membangun website, aplikasi web, dan undangan online yang rapi, mudah digunakan, serta sesuai kebutuhan.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "ULIN | Digital Solutions Studio",
    description:
      "Membantu UMKM dan bisnis lokal membangun website, aplikasi web, dan undangan online yang rapi, mudah digunakan, serta sesuai kebutuhan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#f5f5f5] text-[#111111] antialiased">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
