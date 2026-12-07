import Image from "next/image";
import heroCutout from "@/public/pexels-ketut-subiyanto-4350297-Photoroom.png";

const DOMAIN_BADGE = {
  eyebrow: "Identitas Digital",
  domain: "bisnisanda.ulin.web.id",
  description: "Bangun identitas digital bisnismu.",
} as const;

const SERVICES_BADGE = {
  eyebrow: "Layanan Utama",
  lines: [
    "Landing Page · Company Profile",
    "Aplikasi Web · Undangan Online",
  ],
} as const;

function DomainPresenceCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[16px] border border-white/80 bg-white/80 px-3.5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md sm:px-4 sm:py-3.5 ${className}`}
    >
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
        {DOMAIN_BADGE.eyebrow}
      </p>
      <div className="mt-1 flex items-center gap-1.5">
        <p className="min-w-0 text-[0.75rem] font-semibold leading-[1.2] tracking-[-0.02em] text-slate-900 md:text-[0.875rem]">
          {DOMAIN_BADGE.domain}
        </p>
      </div>
      <p className="mt-1 text-[0.75rem] leading-[1.45] text-slate-600">
        {DOMAIN_BADGE.description}
      </p>
    </div>
  );
}

function ServicesSummaryCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[16px] border border-white/80 bg-white/80 px-3.5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md sm:px-4 sm:py-3.5 ${className}`}
    >
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
        {SERVICES_BADGE.eyebrow}
      </p>
      <div className="mt-1.5 space-y-0.5 text-[0.75rem] font-semibold leading-[1.45] tracking-[-0.01em] text-slate-900 md:text-[0.78125rem]">
        {SERVICES_BADGE.lines.map((line) => (
          <p key={line} className="md:whitespace-nowrap">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[470px]">
      <div className="relative">
        {/* Studio ambient indigo glows behind top-left and bottom-right of the arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-0 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 -bottom-4 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl"
        />

        {/* Portrait frame: on mobile, offset and balance arch insets so both arch and cutout center visually; md+ preserves editorial offset */}
        <div className="relative z-10 mx-auto w-[84%] translate-x-[5%] overflow-hidden rounded-b-[28px] md:mr-2 md:ml-auto md:w-[78%] md:translate-x-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[1%] right-[10%] bottom-0 left-0 overflow-hidden rounded-t-full rounded-b-[28px] bg-gradient-to-b from-[#0F172A] via-[#171A38] to-[#1E1B4B] shadow-[0_24px_54px_rgba(15,23,42,0.24)] ring-1 ring-inset ring-white/10 md:right-[18%]"
          />

          <Image
            src={heroCutout}
            alt="Pemilik usaha menggunakan smartphone untuk mengelola kehadiran digital bersama ULIN"
            preload
            sizes="(max-width: 768px) 84vw, (max-width: 1024px) 340px, 370px"
            className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_16px_28px_rgba(15,23,42,0.18)]"
          />
        </div>

        {/* Floating frosted glass cards positioned around the subject on md+ viewports */}
        <DomainPresenceCard className="hidden md:block md:absolute md:top-[12%] md:-left-6 md:z-20 md:w-[194px] lg:-left-7 lg:w-[208px]" />

        <ServicesSummaryCard className="hidden md:block md:absolute md:-right-5 md:bottom-12 md:z-20 md:w-[228px] lg:-right-4 lg:bottom-11 lg:w-[248px]" />

        <div className="hidden md:block md:absolute md:bottom-4 md:-left-4 md:z-20 md:rounded-[14px] md:border md:border-white/15 md:bg-slate-950 md:px-4 md:py-3 md:text-white md:shadow-[0_14px_32px_rgba(15,23,42,0.28)] lg:left-0">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-white/75">
            Desain Responsif
          </p>
          <p className="mt-0.5 text-[0.8125rem] font-medium leading-[1.3] tracking-[-0.01em] text-white">
            Nyaman di setiap perangkat.
          </p>
        </div>
      </div>

      {/* Mobile reflow (< 768px): unified summary card with crisp surface definition, zero overlap, and readable type */}
      <div className="mt-4 divide-y divide-black/[0.06] overflow-hidden rounded-[18px] border border-black/[0.08] bg-card shadow-[0_10px_28px_rgba(15,23,42,0.06)] md:hidden">
        <div className="px-4 py-3.5">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
            {DOMAIN_BADGE.eyebrow}
          </p>
          <p className="mt-1 text-[0.875rem] font-semibold leading-[1.25] tracking-[-0.02em] text-slate-900">
            {DOMAIN_BADGE.domain}
          </p>
          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-slate-600 text-pretty">
            {DOMAIN_BADGE.description}
          </p>
        </div>

        <div className="px-4 py-3.5">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
            {SERVICES_BADGE.eyebrow}
          </p>
          <div className="mt-1.5 space-y-1 text-[0.8125rem] font-semibold leading-[1.45] tracking-[-0.01em] text-slate-900">
            {SERVICES_BADGE.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="bg-slate-950 px-4 py-3 text-white">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-white/75">
            Desain Responsif
          </p>
          <p className="mt-0.5 text-[0.8125rem] font-medium leading-[1.35] tracking-[-0.01em] text-white">
            Nyaman di setiap perangkat.
          </p>
        </div>
      </div>
    </div>
  );
}
