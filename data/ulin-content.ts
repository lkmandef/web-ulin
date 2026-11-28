import type { MessageKey } from "@/lib/ulin-config";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  scopeNote: string;
  accentClass: string;
  iconName: "layout" | "building" | "database" | "mail";
}

export interface PricingTier {
  id: MessageKey;
  eyebrow: string;
  name: string;
  summary: string;
  price: string;
  caption: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface StandardNote {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: "message" | "file-check" | "code" | "sliders" | "send";
}

export interface DomainOption {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Layanan", href: "#layanan" },
  {
    label: "Portofolio",
    href: "https://portofolio.ulin.web.id",
    external: true,
  },
  { label: "Paket", href: "#paket" },
  { label: "Proses", href: "#proses" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const HERO_CONTENT = {
  locationNote: "Digital Solutions Studio · Banjarmasin, Kalimantan Selatan",
  headlineStart: "Bangun bisnis lewat",
  headlineEmphasisPrimary: "Website",
  headlineEmphasisConnector: "&",
  headlineEmphasisSecondary: "Aplikasi",
  headlineEnd: "yang profesional.",
  description:
    "ULIN membantu UMKM dan bisnis lokal membangun landing page, company profile, aplikasi web, hingga undangan online yang rapi dan sesuai kebutuhan.",
  primaryCta: "Konsultasi via WhatsApp",
  secondaryCta: "Jelajahi layanan",
  previewDomain: "namabisnis.ulin.web.id",
  previewTitleStart: "Wujudkan ide ",
  previewTitleEmphasis: "usahamu.",
  previewBadgeTitle: "Tampilan rapi, siap pakai.",
  previewBadgeSubtitle: "Website · Aplikasi Web · Undangan",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "landing-page",
    number: "01",
    title: "Landing Page",
    description:
      "Halaman ringkas untuk memperkenalkan produk, jasa, promosi, atau acara dengan fokus pada satu tujuan utama.",
    scopeNote: "1 halaman · hingga 5 bagian",
    accentClass: "nexto-tile-accent-pink",
    iconName: "layout",
  },
  {
    id: "company-profile",
    number: "02",
    title: "Company Profile",
    description:
      "Website beberapa halaman untuk menampilkan profil usaha, daftar layanan, galeri, dan informasi kontak bisnis.",
    scopeNote: "3–5 halaman · identitas bisnis",
    accentClass: "nexto-tile-accent-purple",
    iconName: "building",
  },
  {
    id: "aplikasi-web",
    number: "03",
    title: "Sistem Informasi / Aplikasi Web",
    description:
      "Aplikasi berbasis web untuk membantu alur kerja dan pengelolaan data seperti booking, inventaris, maupun administrasi.",
    scopeNote: "Analisis kebutuhan · alur khusus",
    accentClass: "nexto-tile-accent-blue",
    iconName: "database",
  },
  {
    id: "undangan-online",
    number: "04",
    title: "Undangan Online",
    description:
      "Undangan digital praktis berisi informasi acara, galeri foto, peta lokasi, hitung mundur, dan RSVP WhatsApp.",
    scopeNote: "Template praktis · RSVP WhatsApp",
    accentClass: "nexto-tile-accent-green",
    iconName: "mail",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    eyebrow: "Website satu halaman",
    name: "Starter",
    summary: "Landing Page untuk promosi produk, jasa, atau usaha.",
    price: "Rp249.000",
    caption: "Harga perkenalan",
    featured: true,
    features: [
      "Subdomain ULIN atau Domain Custom",
      "1 halaman, maksimal 5 bagian",
      "Desain responsif mobile",
      "Terintegrasi WhatsApp",
      "Google Maps dan media sosial",
      "SEO teknis dasar",
      "2 kali revisi",
      "Dukungan perbaikan bug 15 hari dan 2× perubahan konten kecil",
    ],
    ctaLabel: "Pesan via WhatsApp",
  },
  {
    id: "business",
    eyebrow: "Website bisnis",
    name: "Business",
    summary: "Company Profile untuk memperkenalkan bisnis secara profesional.",
    price: "Rp799.000",
    caption: "Harga perkenalan",
    features: [
      "Domain Custom",
      "3–5 halaman",
      "Desain sesuai identitas bisnis",
      "Profil, layanan, galeri, dan kontak",
      "Terintegrasi WhatsApp",
      "Google Maps",
      "SEO teknis dasar",
      "4 kali revisi",
      "Dukungan perbaikan bug 40 hari dan 3× perubahan konten kecil",
    ],
    ctaLabel: "Pesan via WhatsApp",
  },
  {
    id: "custom",
    eyebrow: "Sesuai kebutuhan",
    name: "Custom",
    summary: "Sistem Informasi dan aplikasi web dengan alur khusus.",
    price: "Penawaran khusus",
    caption: "Harga setelah analisis kebutuhan",
    features: [
      "Laravel dan aplikasi web",
      "Analisis kebutuhan dan alur kerja",
      "Dashboard dan autentikasi",
      "Manajemen database",
      "Sistem booking, inventaris, dan lainnya",
      "Dokumentasi penggunaan dan serah terima",
    ],
    ctaLabel: "Konsultasi WhatsApp",
  },
  {
    id: "undangan",
    eyebrow: "Momen spesial",
    name: "Undangan Online",
    summary: "Undangan digital praktis untuk membagikan detail acara.",
    price: "Rp99.000",
    caption: "Harga mulai",
    features: [
      "Template undangan",
      "Informasi acara dan foto",
      "Maps dan countdown",
      "Tombol RSVP via WhatsApp",
      "Aktif sampai masa yang disepakati",
    ],
    ctaLabel: "Pesan via WhatsApp",
  },
];

export const PRICING_STANDARDS: StandardNote[] = [
  {
    title: "Cepat dan ringan",
    description:
      "Tanpa plugin berat yang memperlambat waktu muat di jaringan seluler pelanggan.",
  },
  {
    title: "Siap untuk mesin pencari",
    description:
      "Struktur kode bersih, responsif di berbagai ukuran layar, dan dilengkapi konfigurasi SEO teknis dasar sejak hari pertama.",
  },
  {
    title: "Keamanan terjaga",
    description:
      "Konfigurasi HTTPS/SSL aktif serta perlindungan dasar dari celah umum website.",
  },
  {
    title: "Ketentuan revisi",
    description:
      "Perubahan desain besar atau tambahan fitur bukan termasuk revisi paket dan ditawarkan terpisah.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Konsultasi",
    description:
      "Ceritakan tujuan, kebutuhan, dan gambaran website yang diinginkan.",
    iconName: "message",
  },
  {
    number: "02",
    title: "Penawaran & DP",
    description:
      "Ruang lingkup, harga, dan waktu pengerjaan disepakati sebelum mulai.",
    iconName: "file-check",
  },
  {
    number: "03",
    title: "Pengerjaan",
    description:
      "Website atau aplikasi dibuat berdasarkan kesepakatan kebutuhan.",
    iconName: "code",
  },
  {
    number: "04",
    title: "Revisi",
    description: "Penyesuaian dilakukan sesuai jumlah revisi pada paket.",
    iconName: "sliders",
  },
  {
    number: "05",
    title: "Serah Terima",
    description:
      "Hasil akhir diserahkan setelah proses dan pembayaran diselesaikan.",
    iconName: "send",
  },
];

export const DOMAIN_OPTIONS: DomainOption[] = [
  {
    id: "subdomain",
    title: "Subdomain ULIN",
    description:
      "Website menggunakan alamat subdomain ULIN (contoh: bisnisanda.ulin.web.id) Gratis",
    badge: "Pilihan praktis untuk mulai",
  },
  {
    id: "custom-domain",
    title: "Domain milik pelanggan",
    description:
      "Gunakan domain pribadi seperti .web.id atau .my.id. Biaya konfigurasi Rp50.000 ditambah harga domain di registrar (belum termasuk PPN).",
    badge: "Identitas domain sendiri",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Berapa kali saya bisa meminta revisi?",
    answer:
      "Jumlah revisi mengikuti paket yang dipilih. Perubahan desain besar atau tambahan fitur bukan termasuk revisi dan akan ditawarkan terpisah.",
  },
  {
    id: "faq-2",
    question: "Apakah teks, foto, dan logo disediakan ULIN?",
    answer:
      "Teks, foto, dan logo disediakan oleh pelanggan. Jika membutuhkan copywriting profesional, biayanya dihitung terpisah.",
  },
  {
    id: "faq-3",
    question: "Bagaimana biaya perpanjangan subdomain ULIN?",
    answer:
      "Subdomain ULIN gratis pada tahun pertama. Tahun berikutnya biaya perpanjangan Rp100.000 per tahun.",
  },
  {
    id: "faq-4",
    question: "Bisakah menggunakan domain sendiri?",
    answer:
      "Bisa. Ada biaya konfigurasi Rp50.000 ditambah harga domain yang dibeli melalui registrar. Biaya domain belum termasuk PPN.",
  },
  {
    id: "faq-5",
    question: "Berapa lama proses pengerjaan?",
    answer:
      "Estimasi waktu dibicarakan saat konsultasi setelah kebutuhan, jumlah halaman, materi, dan ruang lingkup pekerjaan diketahui.",
  },
  {
    id: "faq-6",
    question: "Apakah perlu membayar DP?",
    answer:
      "Ya, pembayaran DP dilakukan setelah penawaran dan ruang lingkup disepakati, sebelum pengerjaan dimulai.",
  },
  {
    id: "faq-7",
    question: "Apakah tersedia maintenance?",
    answer:
      "Tersedia sebagai layanan opsional. Ruang lingkup dan biayanya dibicarakan secara terpisah sesuai kebutuhan.",
  },
  {
    id: "faq-8",
    question: "Berapa lama undangan online aktif?",
    answer: "Masa aktif undangan mengikuti kesepakatan saat pemesanan.",
  },
];

export const FOOTER_NAV_LINKS: NavItem[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Paket", href: "#paket" },
  { label: "Proses", href: "#proses" },
  { label: "Domain", href: "#domain" },
  { label: "FAQ", href: "#faq" },
  {
    label: "Portofolio",
    href: "https://portofolio.ulin.web.id",
    external: true,
  },
];
