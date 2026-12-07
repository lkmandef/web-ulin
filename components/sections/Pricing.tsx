import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_STANDARDS, PRICING_TIERS } from "@/data/ulin-content";
import { getWhatsAppUrl } from "@/lib/ulin-config";

export function Pricing() {
  return (
    <section id="paket" className="nexto-section scroll-mt-0 md:-scroll-mt-1">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-14" />

        <div className="nexto-section-head">
          <div>
            <h2>
              Mulai dari kebutuhan yang paling{" "}
              <em className="font-normal italic">sederhana.</em>
            </h2>
          </div>
          <p className="nexto-section-lede">
            Pilih paket awal atau ceritakan kebutuhan khususmu. Ruang lingkup dan biaya disepakati sebelum pengerjaan.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);

            return (
              <article
                key={tier.id}
                id={`paket-${tier.id}`}
                className={
                  isFeatured
                    ? "flex scroll-mt-24 flex-col rounded-[22px] bg-[#0f0f0f] p-6 text-white shadow-[0_14px_36px_rgba(0,0,0,0.12)]"
                    : "nexto-card flex scroll-mt-24 flex-col p-6 text-[#111111]"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[0.75rem] font-semibold uppercase tracking-[0.06em] ${
                      isFeatured ? "text-white/70" : "text-[#595959]"
                    }`}
                  >
                    {tier.eyebrow}
                  </span>
                  {tier.badge && (
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold ${
                        isFeatured
                          ? "bg-white/15 text-white"
                          : "bg-black/6 text-[#111111]"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-2 text-[1.375rem] font-semibold tracking-[-0.025em] ${
                    isFeatured ? "text-white" : "text-[#0f0f0f]"
                  }`}
                >
                  {tier.name}
                </h3>

                <p
                  className={`mt-1.5 text-[0.875rem] leading-[1.55] text-pretty sm:min-h-[3.25rem] ${
                    isFeatured ? "text-white/75" : "text-[#595959]"
                  }`}
                >
                  {tier.summary}
                </p>

                <div className="mt-5">
                  <div
                    className={`text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.03em] tabular-nums ${
                      isFeatured ? "text-white" : "text-[#0f0f0f]"
                    }`}
                  >
                    {tier.price}
                  </div>
                  <div
                    className={`mt-1 text-[0.75rem] font-medium ${
                      isFeatured ? "text-white/70" : "text-[#595959]"
                    }`}
                  >
                    {tier.caption}
                  </div>
                </div>

                <div
                  className={`my-5 h-px ${
                    isFeatured ? "bg-white/15" : "bg-black/8"
                  }`}
                />

                <ul className="mb-7 grid gap-2.5 p-0 list-none">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-[0.875rem] leading-[1.5] ${
                        isFeatured ? "text-white/90" : "text-[#3a3a3a]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          isFeatured
                            ? "bg-white/15 text-white"
                            : "bg-[#f0f1f4] text-[#111111]"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={getWhatsAppUrl(tier.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isFeatured
                      ? "mt-auto inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-[40px] bg-white py-1.5 pr-2 pl-3.5 text-[0.8125rem] font-semibold text-[#111111] transition-transform hover:-translate-y-0.5 active:scale-[0.96] sm:text-[0.875rem] xl:text-[0.8125rem]"
                      : "nexto-pill-dark mt-auto w-full justify-between gap-2 py-1.5 pr-2 pl-3.5 text-[0.8125rem] sm:text-[0.875rem] xl:text-[0.8125rem]"
                  }
                >
                  <span>{tier.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isFeatured
                        ? "bg-[#111111] text-white"
                        : "bg-white text-[#111111]"
                    }`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                </a>
              </article>
            );
          })}
        </div>

        <div
          className="nexto-card mt-6 p-6 md:p-7"
          aria-label="Standar pengerjaan dan catatan harga"
        >
          <p className="mb-4 text-[0.9375rem] font-semibold text-[#0f0f0f]">
            Standar dasar yang sudah termasuk di setiap paket:
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
            {PRICING_STANDARDS.map((item) => (
              <div key={item.title}>
                <h3 className="text-[0.875rem] font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[0.875rem] leading-[1.55] text-[#595959] text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
