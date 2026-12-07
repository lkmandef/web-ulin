import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactCta } from "@/components/sections/ContactCta";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Portofolio | ULIN Digital Solutions Studio",
  description:
    "Kumpulan proyek website nyata yang dibangun oleh ULIN untuk UMKM dan bisnis lokal, mulai dari landing page hingga company profile.",
  alternates: {
    canonical: "/portofolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main id="konten-utama">
        <section className="pt-8 pb-8 md:pt-14 md:pb-10">
          <div className="nexto-wrap">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-medium text-[#595959] transition-colors hover:text-[#111111]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke beranda</span>
            </Link>

            <div className="mt-4 max-w-[680px]">
              <h1 className="text-[clamp(2rem,4.5vw,3.375rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0f0f0f]">
                Karya nyata untuk{" "}
                <em className="font-serif text-[1.04em] font-semibold italic tracking-[-0.015em] text-[#3d34b8]">
                  UMKM &amp; bisnis lokal.
                </em>
              </h1>
              <p className="mt-4 max-w-[560px] text-[1rem] leading-[1.65] text-[#595959] sm:text-[1.0625rem]">
                Jelajahi website yang sudah aktif dan digunakan klien ULIN, dikelompokkan berdasarkan paket agar Anda mudah melihat hasil nyata sebelum konsultasi.
              </p>
            </div>
          </div>
        </section>

        <PortfolioShowcase />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
