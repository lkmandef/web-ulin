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
  badge?: string;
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

export type PortfolioCategory = "starter" | "business" | "undangan" | "custom";

export interface PortfolioCategoryInfo {
  id: PortfolioCategory;
  label: string;
  packageLabel: string;
  emptyTitle: string;
  emptyDescription: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  packageLabel: string;
  /** Domain publik atau keterangan sistem internal jika aplikasi bersifat terbatas */
  domain: string;
  /** Opsional: URL website live jika dapat diakses publik */
  url?: string;
  summary: string;
  highlights: string[];
  /**
   * Opsional: isi dengan path gambar di `public/` setelah screenshot siap,
   * contoh: "/img/portofolio/kopi-tanjung-pagi.png"
   */
  image?: string;
  /** Penyesuaian frame gambar: "cover" untuk rasio 16:10, "contain-bottom" untuk mockup studio lebar */
  imageFit?: "cover" | "contain-bottom";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Paket", href: "/#paket" },
  { label: "Proses", href: "/#proses" },
  { label: "FAQ", href: "/#faq" },
  { label: "Portofolio", href: "/portofolio" },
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
  mobileSecondaryCta: "Cek Portofolio",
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
  {
    id: "starter",
    eyebrow: "Website satu halaman",
    badge: "Paling Populer",
    name: "Starter",
    summary: "Landing Page untuk promosi produk, jasa, atau usaha.",
    price: "Rp249.000",
    caption: "Harga perkenalan",
    featured: true,
    features: [
      "1 halaman (maksimal 5 bagian)",
      "Subdomain ULIN gratis atau domain sendiri",
      "Terintegrasi WhatsApp, Maps & media sosial",
      "2 kali revisi",
      "Garansi perbaikan bug 15 hari + 2× ubah konten kecil",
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
      "3–5 halaman (profil, layanan, galeri, kontak)",
      "Desain sesuai identitas bisnis",
      "Domain sendiri, WhatsApp & Google Maps",
      "4 kali revisi",
      "Garansi perbaikan bug 40 hari + 3× ubah konten kecil",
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
      "Halaman login & dashboard admin",
      "Pengelolaan data terstruktur",
      "Sistem booking, inventaris, dan lainnya",
      "Dokumentasi penggunaan dan serah terima",
    ],
    ctaLabel: "Konsultasi WhatsApp",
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
      "Tampilan rapi di semua layar, struktur kode bersih, dan diatur agar mudah ditemukan di Google sejak hari pertama.",
  },
  {
    title: "Keamanan terjaga",
    description:
      "Koneksi website terenkripsi (aman saat dibuka di browser) serta perlindungan dasar dari gangguan umum.",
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
      "Website menggunakan alamat subdomain ULIN (contoh: bisnisanda.ulin.web.id). Gratis selamanya, termasuk tahun-tahun berikutnya.",
    badge: "Gratis selamanya",
  },
  {
    id: "custom-domain",
    title: "Domain milik pelanggan",
    description:
      "Gunakan domain sendiri seperti .com, .web.id, atau .my.id. Biaya pemasangan Rp50.000 ditambah harga beli domain dari penyedia resmi (belum termasuk PPN).",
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
    question: "Apakah subdomain ULIN ada biaya perpanjangan?",
    answer:
      "Tidak ada. Subdomain ULIN gratis selamanya, termasuk untuk tahun-tahun berikutnya.",
  },
  {
    id: "faq-4",
    question: "Bisakah menggunakan domain sendiri?",
    answer:
      "Bisa. Ada biaya pemasangan Rp50.000 ditambah harga beli domain dari penyedia domain resmi (belum termasuk PPN).",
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

export const FOOTER_NAV_LINKS: NavItem[] = NAV_ITEMS;

export const PORTFOLIO_CATEGORIES: PortfolioCategoryInfo[] = [
  {
    id: "starter",
    label: "Starter",
    packageLabel: "Paket Starter",
    emptyTitle: "Proyek Paket Starter belum dipublikasikan",
    emptyDescription:
      "Contoh landing page satu halaman untuk UMKM sedang disiapkan.",
  },
  {
    id: "business",
    label: "Business",
    packageLabel: "Paket Business",
    emptyTitle: "Proyek Paket Business belum dipublikasikan",
    emptyDescription:
      "Contoh website company profile multi-halaman sedang disiapkan.",
  },
  {
    id: "undangan",
    label: "Undangan Online",
    packageLabel: "Undangan Online",
    emptyTitle: "Contoh Undangan Online belum dipublikasikan",
    emptyDescription:
      "Kami sedang menyiapkan contoh undangan digital siap pakai. Butuh undangan acara dalam waktu dekat? Konsultasikan langsung lewat WhatsApp.",
  },
  {
    id: "custom",
    label: "Custom",
    packageLabel: "Paket Custom",
    emptyTitle: "Studi kasus Aplikasi Web Custom sedang disiapkan",
    emptyDescription:
      "Proyek sistem informasi dan aplikasi web khusus akan ditambahkan di sini. Ceritakan alur kerja yang kamu butuhkan melalui WhatsApp.",
  },
];

// Rencana isi portofolio: maksimal 3 proyek untuk Starter, Business, dan Undangan Online;
// untuk Custom dapat ditambahkan sesuai studi kasus yang siap dipublikasikan.
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "kopi-tanjung-pagi",
    title: "Kopi Tanjung Pagi",
    category: "starter",
    packageLabel: "Paket Starter",
    domain: "kopitanjungpagi.ulin.web.id",
    url: "https://kopitanjungpagi.ulin.web.id/",
    image: "/img/kopitanjungpagi.webp",
    imageFit: "contain-bottom",
    summary:
      "Landing page toko biji kopi sangrai di Banjarmasin berisi katalog kemasan 250 gram, paket langganan mingguan, pasokan kedai/kantor, dan pemesanan via WhatsApp.",
    highlights: ["Landing page produk", "Order via WhatsApp"],
  },
  {
    id: "pulau-kembang-eco-trip",
    title: "Pulau Kembang Eco Trip",
    category: "starter",
    packageLabel: "Paket Starter",
    domain: "pulaukembang.ulin.web.id",
    url: "https://pulaukembang.ulin.web.id/",
    image: "/img/pulaukembang.webp",
    imageFit: "cover",
    summary:
      "Website informasi paket wisata klotok resmi ke Pulau Kembang, Sungai Barito, Banjarmasin dengan rincian harga transparan, panduan keselamatan, dan pemesanan cepat.",
    highlights: ["Paket wisata lokal", "Booking WhatsApp"],
  },
  {
    id: "pulih-raga-physio-clinic",
    title: "Pulih Raga Physio Clinic",
    category: "business",
    packageLabel: "Paket Business",
    domain: "klinikpulih.ulin.web.id",
    url: "https://klinikpulih.ulin.web.id/",
    image: "/img/klinikpulih.webp",
    imageFit: "contain-bottom",
    summary:
      "Company profile klinik fisioterapi di Banjarmasin untuk menampilkan profil klinik, layanan penanganan otot, sendi, dan saraf, serta informasi konsultasi pasien.",
    highlights: ["Company profile klinik", "Informasi layanan terapi"],
  },
  {
    id: "hafis-rsud-ansari-saleh",
    title: "HAFIS (Hospital APAR & Fire Inspection System)",
    category: "custom",
    packageLabel: "Paket Custom",
    domain: "Sistem internal · RSUD Ansari Saleh",
    image: "/img/hafis.webp",
    imageFit: "cover",
    summary:
      "Aplikasi sistem informasi inspeksi dan monitoring APAR untuk RSUD Dr. H. Moch. Ansari Saleh dalam mengelola data APAR, lokasi penempatan, pencatatan hasil pemeriksaan, serta pemantauan status inspeksi di lingkungan rumah sakit.",
    highlights: ["Inspeksi & monitoring APAR", "Sistem internal rumah sakit"],
  },
];
