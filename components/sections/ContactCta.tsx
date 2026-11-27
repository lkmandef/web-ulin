import { ArrowUpRight } from "lucide-react";
import { getTelegramUrl, getWhatsAppUrl } from "@/lib/ulin-config";

export function ContactCta() {
  const waHref = getWhatsAppUrl("default");
  const tgHref = getTelegramUrl();

  return (
    <section id="kontak" className="nexto-section scroll-mt-5 md:scroll-mt-1">
      <div className="nexto-wrap">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0f0f0f] px-7 py-12 text-white sm:px-12 sm:py-14 md:px-14 md:py-16">
          <div className="nexto-glow-purple pointer-events-none absolute -z-10 rounded-full" aria-hidden="true" />
          <div className="nexto-glow-pink pointer-events-none absolute -z-10 rounded-full" aria-hidden="true" />

          <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="max-w-[540px] text-[clamp(2rem,4vw,3.125rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white text-balance">
                Punya ide? Kita bahas kebutuhan{" "}
                <em className="nexto-gradient-text font-normal italic">
                  digitalmu.
                </em>
              </h2>
              <p className="mt-4 max-w-[430px] text-[0.9375rem] leading-[1.65] text-white/75 text-pretty">
                Ceritakan rencana website atau aplikasi yang ingin kamu bangun bersama ULIN.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-3 rounded-[40px] bg-white py-2 pr-5 pl-2 text-[0.9375rem] font-semibold text-[#111111] transition-transform hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white"
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span>Hubungi ULIN</span>
              </a>

              {tgHref && (
                <a
                  href={tgHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-[40px] border border-white/25 bg-white/10 px-5 py-2 text-[0.9375rem] font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
                >
                  <span>Telegram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
