"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/ulin-content";
import { getWhatsAppUrl } from "@/lib/ulin-config";

export function Faq() {
  const waHref = getWhatsAppUrl("default");
  return (
    <section id="faq" className="nexto-section scroll-mt-0 md:-scroll-mt-1">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-14" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[clamp(1.875rem,3.6vw,2.625rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#0f0f0f] text-balance">
              Hal yang perlu diketahui sebelum{" "}
              <em className="pl-[0.04em] font-normal italic">mulai.</em>
            </h2>
            <p className="mt-4 max-w-[360px] text-[0.9375rem] leading-[1.65] text-[#595959] text-pretty">
              Ringkasan ketentuan revisi, materi konten, domain, dan alur pengerjaan.
            </p>
            <div className="mt-6">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="nexto-pill-light"
              >
                <span>Masih ada pertanyaan? Tanya ULIN</span>
                <ArrowUpRight className="h-4 w-4 text-[#111111]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <Accordion.Root className="nexto-card divide-y divide-black/8 px-6 sm:px-8">
            {FAQ_ITEMS.map((item) => (
              <Accordion.Item key={item.id} value={item.id}>
                <Accordion.Header className="m-0">
                  <Accordion.Trigger className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[1rem] font-semibold leading-[1.4] text-[#0f0f0f] transition-colors hover:text-[#3a3a3a]">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors group-hover:bg-[#e8eaee]"
                    >
                      <Plus className="h-4 w-4 transition-transform duration-200 group-data-[panel-open]:rotate-45" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="ulin-accordion-panel">
                  <p className="pb-5 pr-10 text-[0.9375rem] leading-[1.68] text-[#595959] text-pretty">
                    {item.answer}
                  </p>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
