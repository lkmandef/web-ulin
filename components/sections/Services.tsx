import {
  ArrowRight,
  Building2,
  Database,
  LayoutTemplate,
  MailOpen,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/ulin-content";

const SERVICE_PACKAGE_HREF: Record<ServiceItem["id"], string> = {
  "landing-page": "#paket-starter",
  "company-profile": "#paket-business",
  "aplikasi-web": "#paket-custom",
  "undangan-online": "#paket-undangan",
};

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "layout":
      return <LayoutTemplate className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "building":
      return <Building2 className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "database":
      return <Database className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
    case "mail":
      return <MailOpen className="h-5 w-5 text-[#111111]" aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section id="layanan" className="nexto-section scroll-mt-0 md:-scroll-mt-1">
      <div className="nexto-wrap">
        <div className="nexto-dashed mb-14" />

        <div className="nexto-section-head">
          <div>
            <h2>
              Solusi digital untuk langkah{" "}
              <em className="pr-[0.08em] font-normal italic">bisnismu</em>{" "}
              berikutnya.
            </h2>
          </div>
          <p className="nexto-section-lede">
            Mulai dari halaman promosi ringkas hingga aplikasi web yang mengikuti alur kerja bisnis.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`nexto-card ${service.accentClass} relative flex flex-col overflow-hidden p-7`}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#f5f5f5] border border-black/6">
                  <ServiceIcon name={service.iconName} />
                </span>
                <span className="text-[0.75rem] font-semibold text-[#595959] tabular-nums">
                  {service.number}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-[1.1875rem] font-semibold leading-[1.25] tracking-[-0.02em] text-[#0f0f0f]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-[1.6] text-[#595959] text-pretty">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-black/10 pt-4">
                <span className="text-[0.75rem] font-medium text-[#4a4a4a]">
                  {service.scopeNote}
                </span>
                <a
                  href={SERVICE_PACKAGE_HREF[service.id] ?? "#paket"}
                  aria-label={`Lihat paket untuk ${service.title}`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-transform hover:scale-105 active:scale-[0.96] md:h-9 md:w-9"
                >
                  <ArrowRight className="h-4 w-4 md:h-3.5 md:w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
