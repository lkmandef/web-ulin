"use client";

import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { DOMAIN_OPTIONS } from "@/data/ulin-content";
import { ULIN_CONFIG } from "@/lib/ulin-config";

function slugifyBusinessName(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 32);

  return cleaned || "bisnisanda";
}

export function DomainOptions() {
  const [businessName, setBusinessName] = useState("");
  const slug = slugifyBusinessName(businessName);
  const fullSubdomain = `${slug}.ulin.web.id`;
  const waNumber = ULIN_CONFIG.whatsapp.replace(/\D/g, "");
  const subdomainWaHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Halo ULIN, saya tertarik membuat website dengan subdomain ${fullSubdomain}.`,
  )}`;

  return (
    <section id="domain" className="nexto-section scroll-mt-0 md:-scroll-mt-1">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-14" />

        <div className="nexto-section-head">
          <div>
            <h2>
              Gunakan subdomain ULIN atau domain{" "}
              <em className="font-normal italic">milik bisnismu.</em>
            </h2>
          </div>
          <p className="nexto-section-lede">
            Mulai sederhana dengan alamat dari ULIN, atau gunakan domain sendiri untuk identitas bisnis yang mandiri.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {DOMAIN_OPTIONS.map((option) => (
            <article
              key={option.id}
              className="nexto-card flex flex-col justify-between p-7 md:p-8"
            >
              <div>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.025em] text-[#0f0f0f]">
                  {option.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-[#595959] text-pretty">
                  {option.description}
                </p>

                {option.id === "subdomain" && (
                  <div className="mt-5 border-t border-black/[0.08] pt-5">
                    <label
                      htmlFor="subdomain-preview-input"
                      className="block text-[0.75rem] font-semibold text-[#111111]"
                    >
                      Coba pratinjau alamat bisnismu
                    </label>
                    <input
                      id="subdomain-preview-input"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ketik nama usaha, mis. Warung Mawar"
                      maxLength={40}
                      className="mt-2 min-h-11 w-full rounded-[12px] border border-black/12 bg-[#f5f5f5] px-3.5 text-[0.875rem] text-[#111111] placeholder:text-[#666666] transition-colors focus:border-[#3d34b8] focus:bg-white focus:outline-none"
                    />

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2 rounded-full border border-black/[0.08] bg-[#f5f5f5] px-3 py-1.5 text-[0.8125rem] text-[#111111]">
                        <Globe
                          className="h-3.5 w-3.5 shrink-0 text-[#3d34b8]"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          <strong className="font-semibold text-[#3d34b8]">
                            {slug}
                          </strong>
                          <span className="text-[#595959]">.ulin.web.id</span>
                        </span>
                      </div>

                      <a
                        href={subdomainWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 text-[0.8125rem] font-semibold text-[#111111] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#3d34b8] hover:decoration-[#3d34b8]"
                      >
                        <span>Pakai alamat ini</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <span className="nexto-eyebrow">{option.badge}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
