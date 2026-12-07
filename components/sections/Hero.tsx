import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { HERO_CONTENT } from "@/data/ulin-content";
import { getWhatsAppUrl } from "@/lib/ulin-config";

export function Hero() {
  const waHref = getWhatsAppUrl("default");

  return (
    <section
      id="beranda"
      className="relative scroll-mt-20 pt-5 pb-8 md:pt-12 md:pb-16"
    >
      <div className="nexto-wrap grid grid-cols-1 items-center gap-7 md:gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-12">
        <div className="min-w-0 flex flex-col items-center text-center lg:block lg:text-left">
          <h1 className="max-w-[620px] text-[clamp(1.875rem,4.9vw,3.875rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#0f0f0f]">
            <span className="min-[360px]:block">
              {HERO_CONTENT.headlineStart}
            </span>{" "}
            <span className="my-[0.04em] min-[360px]:block">
              <em className="font-serif text-[1.06em] font-semibold italic tracking-[-0.015em] text-[#3d34b8]">
                {HERO_CONTENT.headlineEmphasisPrimary}
              </em>{" "}
              <span className="mx-1 text-[0.92em] font-bold text-[#0f0f0f] sm:mx-1.5">
                {HERO_CONTENT.headlineEmphasisConnector}
              </span>{" "}
              <em className="font-serif text-[1.06em] font-semibold italic tracking-[-0.015em] text-[#3d34b8]">
                {HERO_CONTENT.headlineEmphasisSecondary}
              </em>
            </span>{" "}
            <span className="min-[360px]:block">
              {HERO_CONTENT.headlineEnd}
            </span>
          </h1>

          <p className="mt-4 max-w-[500px] text-[1rem] leading-[1.65] text-[#595959] text-pretty sm:text-[1.0625rem] md:mt-6">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:mt-8 md:gap-3.5 lg:justify-start">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nexto-pill-dark lg"
            >
              <span className="nexto-arrow-circ lg" aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span>{HERO_CONTENT.primaryCta}</span>
            </a>

            <Link
              href="/portofolio"
              className="nexto-pill-light min-h-12 px-5 text-[0.9375rem] md:hidden"
            >
              <span>{HERO_CONTENT.mobileSecondaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#layanan"
              className="nexto-pill-light hidden min-h-12 px-5 text-[0.9375rem] md:inline-flex"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
