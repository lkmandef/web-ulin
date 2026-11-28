import Image from "next/image";
import heroCutout from "@/public/pexels-ketut-subiyanto-4350297-Photoroom.png";

function DomainPresenceCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[16px] border border-white/80 bg-white/80 px-3.5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md sm:px-4 sm:py-3.5 ${className}`}
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
        Identitas Digital
      </p>
      <div className="mt-1 flex items-center gap-1.5">
        <p className="min-w-0 text-[0.6875rem] font-semibold leading-[1.2] tracking-[-0.02em] text-slate-900 min-[400px]:text-[0.75rem] md:text-[0.875rem]">
          bisnisanda.ulin.web.id
        </p>
      </div>
      <p className="mt-1 text-[0.6875rem] leading-[1.45] text-slate-600 md:text-[0.75rem]">
        Bangun identitas digital bisnismu.
      </p>
    </div>
  );
}

function ServicesSummaryCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[16px] border border-white/80 bg-white/80 px-3.5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-md sm:px-4 sm:py-3.5 ${className}`}
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-[#3d34b8]">
        Layanan Utama
      </p>
      <div className="mt-1.5 space-y-0.5 text-[0.6875rem] font-semibold leading-[1.45] tracking-[-0.01em] text-slate-900 md:text-[0.78125rem]">
        <p className="md:whitespace-nowrap">Landing Page · Company Profile</p>
        <p className="md:whitespace-nowrap">Aplikasi Web · Undangan Online</p>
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

        {/* Subtle editorial watermark positioned cleanly to the right of the dark arch above the right shoulder */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[6%] left-[84%] z-[5] hidden select-none text-left text-slate-900/[0.06] md:block lg:left-[83%] xl:left-[86%]"
        >
          <span className="block font-sans text-[2.5rem] font-bold leading-[0.86] tracking-[-0.04em] xl:text-[3.125rem]">
            ULIN
          </span>
          <span className="block font-serif text-[2rem] font-semibold italic leading-[0.94] tracking-[-0.02em] xl:text-[2.5rem]">
            Studio
          </span>
        </div>

        {/* Portrait frame: on mobile, offset and balance arch insets so both arch and cutout center visually; md+ preserves editorial offset */}
        <div className="relative z-10 mx-auto w-[84%] translate-x-[5%] overflow-hidden rounded-b-[28px] md:mr-2 md:ml-auto md:w-[78%] md:translate-x-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[1%] right-[10%] bottom-0 left-0 overflow-hidden rounded-t-full rounded-b-[28px] bg-gradient-to-b from-[#0F172A] via-[#171A38] to-[#1E1B4B] shadow-[0_24px_54px_rgba(15,23,42,0.24)] ring-1 ring-inset ring-white/10 md:right-[18%]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_40%,rgba(99,102,241,0.28),transparent_48%)]" />
          </div>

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

        <div className="absolute bottom-3 left-1 z-20 rounded-[14px] border border-white/15 bg-slate-950 px-3.5 py-2.5 text-white shadow-[0_14px_32px_rgba(15,23,42,0.28)] md:bottom-4 md:-left-4 md:px-4 md:py-3 lg:left-0">
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-white/75">
            Desain Responsif
          </p>
          <p className="mt-0.5 text-[0.75rem] font-medium leading-[1.3] tracking-[-0.01em] text-white md:text-[0.8125rem]">
            Nyaman di setiap perangkat.
          </p>
        </div>
      </div>

      {/* Mobile reflow (< 768px): stack frosted cards cleanly beneath the portrait */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 md:hidden">
        <DomainPresenceCard />
        <ServicesSummaryCard />
      </div>
    </div>
  );
}
