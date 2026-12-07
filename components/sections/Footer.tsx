import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { FOOTER_NAV_LINKS } from "@/data/ulin-content";
import { ULIN_CONFIG, getTelegramUrl, getWhatsAppUrl } from "@/lib/ulin-config";

export function Footer() {
  const waHref = getWhatsAppUrl("default");
  const tgHref = getTelegramUrl();
  const currentYear = Math.max(2026, new Date().getFullYear());

  return (
    <footer className="relative bg-transparent pt-6 pb-10">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-12" />

        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <BrandLogo href="/#beranda" ariaLabel="ULIN, kembali ke atas" />
            <p className="mt-4 max-w-[340px] text-[0.875rem] leading-[1.65] text-[#595959]">
              Studio solusi digital di Banjarmasin untuk membantu UMKM dan bisnis lokal membangun website, aplikasi web, dan undangan online.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#111111]">
              Navigasi
            </h2>
            <ul className="m-0 grid gap-1 p-0 list-none">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 py-1 text-[0.875rem] text-[#4a4a4a] transition-colors hover:text-[#111111] md:min-h-9"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only"> (buka di tab baru)</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center py-1 text-[0.875rem] text-[#4a4a4a] transition-colors hover:text-[#111111] md:min-h-9"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-[#111111]">
              Kontak
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="nexto-pill-dark"
              >
                <span className="nexto-arrow-circ" aria-hidden="true">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
                <span>Chat WhatsApp</span>
              </a>

              {tgHref && (
                <a
                  href={tgHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nexto-pill-light"
                >
                  <span>Telegram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-4 text-[0.875rem] leading-[1.6] text-[#595959]">
              {ULIN_CONFIG.location}
            </p>
          </div>
        </div>

        <div className="nexto-dashed" />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-6 text-[0.8125rem] text-[#595959]">
          <span>© {currentYear} {ULIN_CONFIG.brandName}. Hak cipta dilindungi.</span>
          <span>{ULIN_CONFIG.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
