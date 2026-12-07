# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **UMKM, bisnis lokal, dan organisasi di seluruh Indonesia** (layanan remote) yang membutuhkan kehadiran digital profesional tanpa proses teknis yang rumit — mulai dari landing page promosi, company profile, hingga sistem informasi/aplikasi web khusus.
- **Perorangan atau penyelenggara acara** yang membutuhkan undangan online siap pakai.

## Product Purpose

**ULIN (`ulin.` — Digital Solutions Studio)** adalah website resmi studio solusi digital yang berbasis di Banjarmasin, Kalimantan Selatan (`https://ulin.web.id`) untuk melayani klien di seluruh Indonesia secara remote.

Tujuannya adalah membantu calon klien memahami layanan, membandingkan paket dengan harga transparan, melihat alur kerja, dan langsung memulai konsultasi via WhatsApp tanpa hambatan.

## Positioning

- **Konsultasi langsung dan ramah via WhatsApp** (`wa.me/6285604537002`) tanpa birokrasi atau formulir panjang.
- **Harga paket jelas dan transparan sejak awal** (Starter/Landing Page, Business/Company Profile, Custom/Aplikasi Web, Undangan Online) sehingga calon klien tahu ruang lingkup sebelum menghubungi.
- **Opsi domain fleksibel** termasuk subdomain `*.ulin.web.id` yang **gratis selamanya** (termasuk tahun-tahun berikutnya) bagi bisnis yang belum memiliki domain sendiri, maupun domain kustom.

## Operating Context

- **Bahasa utama:** Bahasa Indonesia yang lugas, ramah, dan mudah dipahami pemilik usaha non-teknis.
- **Alur utama pengunjung:** Mendarat di Hero -> memahami 4 layanan utama -> memeriksa paket & harga -> memahami proses pengerjaan & opsi domain -> membaca FAQ -> klik CTA WhatsApp dengan pesan terisi otomatis sesuai paket (`getWhatsAppUrl`).
- **Struktur landing page:** Bagian `Layanan` (`Services`) dan `Paket` (`Pricing`) sengaja dipertahankan sebagai dua bagian terpisah.
- **Portofolio:** Halaman internal [`/portofolio`](app/portofolio/page.tsx) menampilkan proyek nyata berdasarkan kategori paket (`Starter`, `Business`, `Undangan Online`, `Custom`). Saat ini berisi proyek `Starter` (`kopitanjungpagi.ulin.web.id`, `pulaukembang.ulin.web.id`), `Business` (`klinikpulih.ulin.web.id`), dan `Custom` (`HAFIS — RSUD Dr. H. Moch. Ansari Saleh`), dengan target masing-masing 3 proyek untuk `Starter`, `Business`, dan `Undangan Online`.

## Capabilities and Constraints

- **Konten terpusat:** Seluruh salinan layanan, paket, proses, domain, dan FAQ dikelola di `data/ulin-content.ts`, sedangkan konfigurasi merek dan kontak WhatsApp berada di `lib/ulin-config.ts`.
- **Kanal kontak aktif:** WhatsApp aktif sebagai kanal utama; Telegram dikosongkan (`ULIN_CONFIG.telegram = ""`) hingga siap diaktifkan.
- **Batasan klaim:** Jangan mengarang testimoni klien, angka proyek, atau studi kasus fiktif; rujuk portofolio nyata ke `https://portofolio.ulin.web.id`.

## Brand Commitments

- **Nama & identitas:** `ULIN` (wordmark `ulin.`) — Digital Solutions Studio.
- **Nada komunikasi:** Profesional, membumi, jelas, dan membantu (tidak bertele-tele atau penuh jargon teknis yang membingungkan UMKM).

## Evidence on Hand

- Salinan resmi layanan, paket harga, langkah proses, opsi domain, dan FAQ pada `data/ulin-content.ts`.
- Konfigurasi merek, lokasi, domain, dan tautan WhatsApp pada `lib/ulin-config.ts`.
- Aset visual hero (`public/pexels-ketut-subiyanto-4350297-Photoroom.png`) dan ikon web/manifest pada `public/`.
- **Belum ada di repositori:** Gambar pratinjau untuk proyek selain `klinikpulih.ulin.web.id`, proyek `Undangan Online`, serta testimoni klien. Jangan mengarang testimoni atau proyek fiktif.

## Product Principles

1. **Transparansi sejak awal:** Ruang lingkup layanan dan harga paket harus langsung terbaca jelas sebelum klien menghubungi.
2. **Satu langkah menuju percakapan:** Setiap jalur utama bermuara pada konsultasi WhatsApp yang ringan dengan konteks paket yang sudah terisi otomatis.
3. **Bahasa pemilik usaha:** Jelaskan manfaat bisnis dan hasil akhir secara sederhana alih-alih istilah teknis yang asing bagi UMKM.
4. **Kejujuran bukti:** Tampilkan hanya informasi, harga, dan portofolio yang nyata; hindari klaim atau testimoni buatan.
