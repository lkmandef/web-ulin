"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_ITEMS } from "@/data/ulin-content";
import { getWhatsAppUrl } from "@/lib/ulin-config";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const waHref = getWhatsAppUrl("default");

  return (
    <header className="sticky top-0 z-50 bg-[#f5f5f5]/85 backdrop-blur-md">
      <div className="nexto-wrap relative flex min-h-[72px] items-center justify-between gap-4 py-3">
        <div className="nexto-dashed absolute right-10 bottom-0 left-10 max-md:right-6 max-md:left-6 max-sm:right-[18px] max-sm:left-[18px]" />

        <BrandLogo />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.external && !item.href.includes("#") && pathname === item.href;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-[0.875rem] font-medium text-[#4a4a4a] transition-colors hover:text-[#111111]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center text-[0.875rem] transition-colors ${
                  isActive
                    ? "font-semibold text-[#111111]"
                    : "font-medium text-[#4a4a4a] hover:text-[#111111]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="nexto-pill-dark hidden md:inline-flex"
          >
            <span className="nexto-arrow-circ" aria-hidden="true">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span>Chat WhatsApp</span>
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-transform active:scale-[0.96] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 md:hidden" />
              <Dialog.Popup
                role="dialog"
                aria-modal="true"
                className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto overscroll-contain bg-[#f5f5f5] p-6 shadow-2xl transition-transform duration-200 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full md:hidden"
              >
                <div className="flex items-center justify-between pb-4">
                  <Dialog.Title className="text-[1.125rem] font-bold tracking-[-0.03em] text-[#111111]">
                    Menu ULIN
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Tutup menu navigasi"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] transition-transform active:scale-[0.96]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>

                <div className="nexto-dashed" />

                <nav aria-label="Menu navigasi seluler" className="mt-4 flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const isActive = !item.external && !item.href.includes("#") && pathname === item.href;

                    if (item.external) {
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpen(false)}
                          className="flex min-h-12 items-center justify-between border-b border-dashed border-black/15 py-3 text-[1.125rem] font-semibold text-[#111111]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-[#595959]" aria-hidden="true" />
                          <span className="sr-only"> (buka di tab baru)</span>
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-12 items-center justify-between border-b border-dashed border-black/15 py-3 text-[1.125rem] ${
                          isActive ? "font-bold text-[#3d34b8]" : "font-semibold text-[#111111]"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-6">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="nexto-pill-dark lg w-full"
                  >
                    <span className="nexto-arrow-circ lg" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
