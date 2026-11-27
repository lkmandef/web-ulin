# ULIN Audit Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Resolve all P0, P1, and P2 UI/UX, copy, accessibility, and responsive layout findings identified in the browser audit of `ulin-web`.

**Architecture:** Apply targeted fixes across data constants (`data/ulin-content.ts`), section components (`Services.tsx`, `Pricing.tsx`, `HeroVisual.tsx`, `Navbar.tsx`, `Faq.tsx`), and timeline grid breakpoints (`app/globals.css`) while preserving ULIN's existing Nexto design system and zero extra dependencies.

**Tech Stack:** Next.js 16.4.6, React 19, Tailwind CSS v4, TypeScript, `@base-ui/react`.

---

## Global Constraints

- Keep all copy grounded in existing ULIN offerings (`Landing Page`, `Company Profile`, `Aplikasi Web`, `Undangan Online`) with zero fabricated claims or em dashes.
- Maintain `>= 44px` interactive tap targets on mobile (`< 768px`) and zero horizontal overflow down to `320px`.
- Verify every change via `tsc --noEmit`, targeted `eslint`, `next build`, and live Chrome DevTools inspection.

---

### Task 1: Fix P0 Subdomain Typo & P2 Custom Tier Feature Density (`data/ulin-content.ts`)

**Files:**
- Modify: `data/ulin-content.ts:178-184` and `data/ulin-content.ts:264-271`

- [ ] **Step 1:** Restore complete, typo-free subdomain copy in `DOMAIN_OPTIONS[0].description`: `"Website menggunakan alamat subdomain ULIN (contoh: bisnisanda.ulin.web.id). Gratis pada tahun pertama; perpanjangan tahun berikutnya Rp100.000 per tahun."`
- [ ] **Step 2:** Add two factual process-grounded items (`"Analisis kebutuhan dan alur kerja"` and `"Dokumentasi penggunaan dan serah terima"`) to `PRICING_TIERS[2].features` (`Custom`) to balance card height whitespace.

### Task 2: Fix P1 Services Arrow Buttons & P2 Italic Spacing (`components/sections/Services.tsx`, `components/sections/Faq.tsx`)

**Files:**
- Modify: `components/sections/Services.tsx:31-34` and `components/sections/Services.tsx:66-77`
- Modify: `components/sections/Faq.tsx:15-18`

- [ ] **Step 1:** Add `shrink-0`, `gap-3` on the footer row, and responsive `h-11 w-11 md:h-9 md:w-9` on the circular `→` link in `Services.tsx`, and map each service `id` to its corresponding `#paket-${tierId}` anchor.
- [ ] **Step 2:** Add `pr-[0.08em]` on `<em className="pr-[0.08em] font-normal italic">` in `Services.tsx` and `pl-[0.04em]` on `<em>` in `Faq.tsx` so italic glyphs clear adjacent upright words cleanly.

### Task 3: Fix P1 Pricing CTA Padding & Anchor Targets (`components/sections/Pricing.tsx`)

**Files:**
- Modify: `components/sections/Pricing.tsx:29-36` and `components/sections/Pricing.tsx:107-128`

- [ ] **Step 1:** Add `id={`paket-${tier.id}`}` and `scroll-mt-28` on each pricing `<article>`.
- [ ] **Step 2:** Tune pricing CTA padding and sizing (`gap-2 pl-4 pr-2 py-1.5 text-[0.8125rem] 2xl:text-[0.875rem]`) on both featured and regular tier buttons so `"Konsultasi via WhatsApp"` and `"Pesan via WhatsApp"` have comfortable breathing room inside 4-column `248px` cards.

### Task 4: Fix P1 Mobile Watermark Occlusion, P2 Process Breakpoint, & P2 Drawer Semantics

**Files:**
- Modify: `components/sections/HeroVisual.tsx:59`
- Modify: `app/globals.css:333-344` and `app/globals.css:412`
- Modify: `components/sections/Navbar.tsx:64`

- [ ] **Step 1:** Hide the right-side `ULIN Studio` watermark below `md` (`hidden md:block`) in `HeroVisual.tsx` so it never appears clipped behind the arch on mobile.
- [ ] **Step 2:** Adjust `.nexto-process-timeline` media queries in `app/globals.css` (`@media (max-width: 1023px)` -> `repeat(3, minmax(0, 1fr))` and `@media (max-width: 639px)` -> `1fr`) so `1024px` keeps the 5-column timeline and `768px` shows a balanced 3+2 grid without an orphan row.
- [ ] **Step 3:** Add explicit `role="dialog"` and `aria-modal="true"` on `Dialog.Popup` in `Navbar.tsx`.

### Task 5: Build & Browser Verification

- [ ] **Step 1:** Run `npm run typecheck`, targeted `eslint` across all edited files, and `npm run build`.
- [ ] **Step 2:** Start `npx next start -p 3099` and verify every P0, P1, and P2 fix in Chrome across `1440×900`, `1280×800`, `1024×768`, `768×1024`, and `375×812`.
