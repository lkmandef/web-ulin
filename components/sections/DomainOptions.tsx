import { DOMAIN_OPTIONS } from "@/data/ulin-content";

export function DomainOptions() {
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
