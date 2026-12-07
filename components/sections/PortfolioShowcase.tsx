"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, Globe, Image as ImageIcon, Lock, Maximize2, X } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/ulin-content";
import { getWhatsAppUrl } from "@/lib/ulin-config";

type FilterValue = "all" | PortfolioCategory;

export function PortfolioShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

  const activeCategoryMeta =
    activeFilter === "all"
      ? null
      : PORTFOLIO_CATEGORIES.find((cat) => cat.id === activeFilter) ?? null;

  return (
    <section aria-label="Daftar karya ULIN" className="pb-12 md:pb-16">
      <div className="nexto-wrap">
        <div
          role="group"
          aria-label="Filter kategori paket"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[0.875rem] font-medium transition-colors ${
              activeFilter === "all"
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-black/10 bg-white text-[#4a4a4a] hover:border-black/20 hover:text-[#111111]"
            }`}
          >
            <span>Semua</span>
            <span
              className={`text-[0.75rem] tabular-nums ${
                activeFilter === "all" ? "text-white/75" : "text-[#595959]"
              }`}
            >
              {PORTFOLIO_PROJECTS.length}
            </span>
          </button>

          {PORTFOLIO_CATEGORIES.map((category) => {
            const count = PORTFOLIO_PROJECTS.filter(
              (project) => project.category === category.id,
            ).length;
            const isSelected = activeFilter === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(category.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[0.875rem] font-medium transition-colors ${
                  isSelected
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-black/10 bg-white text-[#4a4a4a] hover:border-black/20 hover:text-[#111111]"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`text-[0.75rem] tabular-nums ${
                    isSelected ? "text-white/75" : "text-[#595959]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="nexto-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-black/[0.06] bg-[#eef0f4]">
                  {project.image ? (
                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Perbesar pratinjau ${project.title}`}
                      className="relative block h-full w-full cursor-zoom-in bg-white text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      <Image
                        src={project.image}
                        alt={`Pratinjau website ${project.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={
                          project.imageFit === "contain-bottom"
                            ? "origin-bottom translate-x-1 scale-[1.06] object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.09]"
                            : "object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        }
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/90 px-2.5 py-1 text-[0.75rem] font-medium text-[#111111] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>Perbesar</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4">
                      <div className="flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/90 px-3 py-1.5 text-[0.75rem] text-[#4a4a4a]">
                        {project.url ? (
                          <Globe className="h-3.5 w-3.5 shrink-0 text-[#3d34b8]" aria-hidden="true" />
                        ) : (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-[#3d34b8]" aria-hidden="true" />
                        )}
                        <span className="truncate font-medium">{project.domain}</span>
                      </div>

                      <div className="my-auto flex flex-col items-center justify-center px-3 text-center">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white text-[#4a4a4a]">
                          <ImageIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <p className="mt-2.5 text-[0.875rem] font-semibold text-[#111111]">
                          {project.title}
                        </p>
                        <p className="mt-0.5 text-[0.75rem] text-[#595959]">
                          Slot pratinjau screenshot siap diisi
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-white/80 px-2 py-0.5 text-[0.6875rem] font-medium text-[#4a4a4a]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eef0f4] px-2.5 py-1 text-[0.75rem] font-semibold text-[#111111]">
                      {project.packageLabel}
                    </span>
                    <span className="truncate text-[0.75rem] font-medium text-[#595959]">
                      {project.domain}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-[1.25rem] font-semibold tracking-[-0.02em] text-[#0f0f0f]">
                    {project.title}
                  </h2>

                  <p className="mt-2 flex-1 text-[0.875rem] leading-[1.6] text-[#595959] text-pretty">
                    {project.summary}
                  </p>

                  <div className="mt-5 border-t border-black/[0.06] pt-4">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nexto-pill-dark w-full justify-between gap-2 py-1.5 pr-2 pl-4 text-[0.875rem]"
                      >
                        <span>Kunjungi Website</span>
                        <span className="nexto-arrow-circ" aria-hidden="true">
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>
                      </a>
                    ) : (
                      <a
                        href={getWhatsAppUrl(project.category)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nexto-pill-light w-full justify-between gap-2 px-4 py-2 text-[0.875rem]"
                      >
                        <span>Konsultasi Sistem Serupa</span>
                        <ArrowUpRight className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          activeCategoryMeta && (
            <div className="nexto-card px-6 py-12 text-center md:px-10 md:py-14">
              <span className="inline-block rounded-full bg-[#eef0f4] px-3 py-1 text-[0.75rem] font-semibold text-[#111111]">
                {activeCategoryMeta.packageLabel}
              </span>
              <h2 className="mx-auto mt-4 max-w-[460px] text-[1.375rem] font-semibold tracking-[-0.02em] text-[#0f0f0f]">
                {activeCategoryMeta.emptyTitle}
              </h2>
              <p className="mx-auto mt-2.5 max-w-[500px] text-[0.9375rem] leading-[1.65] text-[#595959] text-pretty">
                {activeCategoryMeta.emptyDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={getWhatsAppUrl(activeCategoryMeta.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nexto-pill-dark lg"
                >
                  <span className="nexto-arrow-circ lg" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span>Konsultasi {activeCategoryMeta.label} via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveFilter("all")}
                  className="nexto-pill-light min-h-12 cursor-pointer px-5 text-[0.9375rem]"
                >
                  Lihat semua proyek
                </button>
              </div>
            </div>
          )
        )}
      </div>

      <Dialog.Root
        open={Boolean(previewProject)}
        onOpenChange={(open) => {
          if (!open) setPreviewProject(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 m-auto flex h-fit max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl flex-col overflow-y-auto rounded-[22px] border border-black/10 bg-white shadow-2xl transition-all duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0"
          >
            {previewProject && (
              <>
                <div className="flex items-center justify-between gap-4 border-b border-black/[0.08] px-5 py-3.5 sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#eef0f4] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#111111]">
                        {previewProject.packageLabel}
                      </span>
                      <span className="truncate text-[0.75rem] font-medium text-[#595959]">
                        {previewProject.domain}
                      </span>
                    </div>
                    <Dialog.Title className="mt-1 truncate text-[1.0625rem] font-semibold tracking-[-0.02em] text-[#0f0f0f]">
                      {previewProject.title}
                    </Dialog.Title>
                  </div>

                  <Dialog.Close
                    aria-label="Tutup pratinjau proyek"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors hover:bg-[#e8eaee]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>

                {previewProject.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                    <Image
                      src={previewProject.image}
                      alt={`Pratinjau besar ${previewProject.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className={
                        previewProject.imageFit === "contain-bottom"
                          ? "object-contain object-center p-2"
                          : "object-cover object-center"
                      }
                    />
                  </div>
                )}

                <div className="flex flex-col gap-4 border-t border-black/[0.08] bg-[#fafafa] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <p className="max-w-[460px] text-[0.875rem] leading-[1.55] text-[#595959] text-pretty">
                    {previewProject.summary}
                  </p>

                  {previewProject.url ? (
                    <a
                      href={previewProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nexto-pill-dark shrink-0 justify-between gap-2 py-1.5 pr-2 pl-4 text-[0.875rem]"
                    >
                      <span>Kunjungi Website</span>
                      <span className="nexto-arrow-circ" aria-hidden="true">
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                    </a>
                  ) : (
                    <a
                      href={getWhatsAppUrl(previewProject.category)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nexto-pill-dark shrink-0 justify-between gap-2 py-1.5 pr-2 pl-4 text-[0.875rem]"
                    >
                      <span>Konsultasi Sistem Serupa</span>
                      <span className="nexto-arrow-circ" aria-hidden="true">
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                    </a>
                  )}
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
