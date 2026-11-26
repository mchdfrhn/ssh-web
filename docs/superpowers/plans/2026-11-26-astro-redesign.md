# Redesign SSH ke Astro — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengganti SPA Vite/React di root repo dengan situs Astro statis dua bahasa (ID/EN) bergaya "Technical Blueprint", berisi homepage, karya, layanan, sektor, cara kerja, tentang, insights, dan form brief ke WhatsApp, dengan animasi GSAP yang tetap ringan di mobile.

**Architecture:** Astro static output. Setiap rute punya file halaman tipis per bahasa (`src/pages/...` dan `src/pages/en/...`) yang memanggil satu view bersama (`src/views/*.astro`) dengan prop `locale`. Slug yang berbeda per bahasa dipetakan oleh satu modul rute murni (`src/i18n/routes.ts`) yang juga memberi URL alternatif untuk hreflang dan pengalih bahasa. Konten panjang berada di content collections Markdown per bahasa. GSAP dimuat sebagai satu modul enhancement yang hanya aktif setelah JS jalan.

**Tech Stack:** Astro 7.4.x, TypeScript, Tailwind CSS 4.3 (`@tailwindcss/vite`), GSAP 3.15 + ScrollTrigger, `@astrojs/sitemap` 3.7, `@astrojs/check`, Fontsource (`@fontsource-variable/geist`, `@fontsource-variable/jetbrains-mono`), Vitest 5, Playwright 1.65, `node-html-parser`, `linkinator` 8. Deploy: Vercel.

**Spec:** `docs/superpowers/specs/2026-11-26-astro-redesign-design.md`

## Global Constraints

- Branch kerja: `feat/astro-redesign`. `main` tidak disentuh sampai pemilik menyetujui preview Vercel.
- `site: "https://surupan.tech"`. Canonical, hreflang, sitemap, dan og:url memakai domain ini.
- i18n: `defaultLocale: "id"`, `locales: ["id","en"]`, `prefixDefaultLocale: false`. ID di `/…`, EN di `/en/…`.
- **Tidak ada harga di mana pun**: tidak ada "Rp", "harga", "price", "paket", "diskon", "gratis", atau "free" sebagai promo.
- Karya yang ditampilkan hanya 4: `dashboard-kepegawaian`, `sipekad`, `ruang-sdm`, `sttpu-website`. Huora Beauty dan Metland Cikarang tidak muncul di mana pun.
- Angka yang boleh tampil hanya: **140+ pegawai terkelola**, **227 pengajuan diproses**, **68 data, 0 error impor** (EN: *140+ employees managed*, *227 requests processed*, *68 records, 0 import errors*). Tidak ada angka lain.
- Komitmen: garansi **3 bulan** bugfix & maintenance; klien mendapat **kepemilikan penuh source code**, akses lengkap, dan dokumen handover; Perawatan merespons **maksimal 1 hari kerja**, isu kritis **di hari yang sama pada jam kerja**.
- Token warna: `--bg #0E0F0C`, `--surface #1A1B17`, `--text #E8E6DF`, `--text-muted #8A8A80`, `--line rgb(255 255 255 / .08)`, `--line-strong rgb(255 255 255 / .16)`, `--accent #C6F432`, `--on-accent #0E0F0C`. Aksen hanya lewat `var(--accent)`, tidak di-hardcode.
- Font: Geist (sans) + JetBrains Mono (mono), self-hosted. Tidak boleh ada request ke Google Fonts atau CDN.
- Dilarang: gradient text, orb atau blur blob, glassmorphism, neon glow, emoji/✨ di UI, kartu ikon 3 kolom generik, popup, sticky CTA, custom cursor, three.js.
- Sektor tidak muncul di nav utama maupun hero. Halaman sektor hanya ditautkan dari footer dan halaman layanan.
- Animasi hanya memakai `transform`/`opacity`. Tanpa smooth-scroll library dan tanpa pin di mobile. `prefers-reduced-motion: reduce` mematikan semua animasi.
- Konten harus terlihat penuh tanpa JS. State awal tersembunyi hanya berlaku di bawah `html.js`.
- Env: `PUBLIC_CONTACT_WHATSAPP_NUMBER` (default `6285771826637`), `PUBLIC_CONTACT_WHATSAPP_DISPLAY` (default `+62 857-7182-6637`), `PUBLIC_CONTACT_EMAIL` (default `halo@surupan.tech`), `PUBLIC_SOCIAL_GITHUB_URL`, `PUBLIC_SOCIAL_LINKEDIN_URL`, `PUBLIC_SOCIAL_INSTAGRAM_URL`.
- File di luar website (`sales-templates/`, `social/`, `templates-preview/`, brosur, flyer, brand guide, `generate_brand_guide.py`, `seo-audit-report.md`) tidak disentuh.

## Review Focus

1. **Pengalih bahasa di halaman yang slug-nya beda per bahasa** (mis. `/layanan/sistem-aplikasi` → `/en/services/systems-applications`) harus menuju halaman padanannya, bukan 404 atau homepage. Diuji di Task 2 (unit) dan Task 10 (dist: setiap tautan alternatif ada di `dist`).
2. **JS gagal atau lambat**: elemen yang dianimasikan tidak boleh tersembunyi kalau JS tidak jalan. Diuji di Task 9 (Playwright dengan `javaScriptEnabled: false`).
3. **Layar 360px**: garis grid, panel hero, string mono panjang, atau kata Indonesia panjang tidak boleh membuat horizontal scroll. Diuji di Task 11 (Playwright memeriksa `scrollWidth <= clientWidth` di semua halaman).
4. **Isi form dengan karakter khusus** (`&`, `#`, `?`, baris baru, emoji, field opsional kosong): pesan WhatsApp harus ter-encode utuh tanpa baris "undefined". Diuji di Task 8 (unit).
5. **URL lama** (`/industri/klinik`, `/industri/fnb`, `/industri/distributor`, `/templates`) harus dialihkan, bukan 404. Diuji di Task 10 (dist test atas `vercel.json`).

---

## File Structure

```
astro.config.mjs              # site, i18n, sitemap, tailwind vite plugin
vercel.json                   # headers (CSP), redirects
vitest.config.ts              # unit + dist projects
playwright.config.ts
src/
  env.ts                      # contact/social config dari import.meta.env + default
  i18n/routes.ts              # RouteKey, localizePath, alternates, localeFromPath
  i18n/ui.ts                  # kamus string UI id/en, t(locale)
  lib/whatsapp.ts             # buildBriefMessage, buildWhatsAppUrl
  lib/content.ts              # getLocalized(collection, locale), entrySlug
  data/metrics.ts             # 3 metrik nyata
  content.config.ts           # collections: work, services, sectors, insights
  content/{work,services,sectors,insights}/{id,en}/*.md
  assets/portfolio/<slug>/*   # dipindah dari public/portfolio (4 proyek)
  styles/global.css           # tokens, base, grid background, tipe
  layouts/BaseLayout.astro    # <head> SEO, hreflang, font, header/footer, motion
  components/                 # Header, MobileMenu, LangSwitch, Footer, SectionLabel,
                              # Button, HeroPanel, WorkCard, ServiceRow, ProcessSteps,
                              # InsightCard, CtaBlock, Gallery, BriefForm
  views/                      # Home, WorkIndex, WorkDetail, ServicesIndex, ServiceDetail,
                              # SectorDetail, Process, About, InsightsIndex, InsightDetail,
                              # StartProject, NotFound
  scripts/motion.ts           # GSAP enhancement
  scripts/menu.ts             # mobile menu toggle
  scripts/brief-form.ts       # validasi + submit form
  pages/…  pages/en/…         # file tipis per rute
tests/unit/*.test.ts
tests/dist/*.test.ts          # berjalan atas dist/ hasil build
tests/e2e/*.spec.ts           # Playwright atas `astro preview`
```

Tabel rute (sumber kebenaran untuk `routes.ts`):

| RouteKey | id | en |
|---|---|---|
| `home` | `/` | `/en/` |
| `work` | `/karya/` | `/en/work/` |
| `workDetail` | `/karya/:slug/` | `/en/work/:slug/` |
| `services` | `/layanan/` | `/en/services/` |
| `serviceDetail` | `/layanan/:slug/` | `/en/services/:slug/` |
| `sectorDetail` | `/sektor/:slug/` | `/en/sectors/:slug/` |
| `process` | `/cara-kerja/` | `/en/process/` |
| `about` | `/tentang/` | `/en/about/` |
| `insights` | `/insights/` | `/en/insights/` |
| `insightDetail` | `/insights/:slug/` | `/en/insights/:slug/` |
| `start` | `/mulai-proyek/` | `/en/start-a-project/` |

Slug konten per bahasa (frontmatter `slug`, padanan lewat frontmatter `key`):

| collection | key | slug id | slug en |
|---|---|---|---|
| work | dashboard-kepegawaian, sipekad, ruang-sdm, sttpu-website | sama dengan key | sama dengan key |
| services | systems | `sistem-aplikasi` | `systems-applications` |
| services | website | `website` | `website` |
| services | care | `perawatan` | `care` |
| sectors | government | `pemerintahan-instansi` | `government` |
| sectors | education | `pendidikan` | `education` |
| sectors | property | `properti` | `property` |
| sectors | health-beauty | `kesehatan-kecantikan` | `health-beauty` |

Trailing slash: `trailingSlash: "always"`, `build.format: "directory"`.

---

### Task 1: Scaffold Astro menggantikan Vite + layout dasar

**Files:**
- Create: `astro.config.mjs`, `src/env.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro` (sementara), `vitest.config.ts`, `tests/dist/helpers.ts`, `tests/dist/base.test.ts`, `.env.example` (ganti isi)
- Modify: `package.json` (dependencies dan scripts), `tsconfig.json` (extends `astro/tsconfigs/strict`), `.gitignore` (`.astro/`)
- Delete: `src/` lama (seluruhnya), `index.html`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `components.json`, `tsconfig.app.json`, `tsconfig.node.json`, `bun.lockb`, `public/_redirects`, `public/sitemap.xml`, `public/templates/`, `dist/`

**Interfaces:**
- Produces: `BaseLayout` props `{ locale: Locale; title: string; description: string; routeKey: RouteKey; params?: Record<string,string>; alternatesOverride?: Partial<Record<Locale,string>>; ogImage?: string }`. Task 1 boleh memakai stub sementara untuk tipe yang baru dibuat di Task 2.
- Produces: `src/env.ts` mengekspor `contact = { whatsappNumber, whatsappDisplay, email }` dan `social = { github, linkedin, instagram }`.
- Produces: `tests/dist/helpers.ts` mengekspor `readPage(path: string): HTMLElement` (parse `dist/<path>/index.html`) dan `allPages(): string[]`.

- [ ] **Step 1:** `git checkout -b feat/astro-redesign`. Sebelum menghapus `src/`, salin `src/components/PortfolioSection.tsx`, `ServicesSection.tsx`, dan `ProcessSection.tsx` ke `/tmp`-scratch sebagai bahan Task 3 (semuanya juga tetap ada di git history).
- [ ] **Step 2:** Hapus file Vite yang tercantum di atas. Pasang `astro@^7.4`, `@astrojs/sitemap`, `@astrojs/check`, `tailwindcss@^4.3`, `@tailwindcss/vite`, `gsap@^3.15`, `@fontsource-variable/geist`, `@fontsource-variable/jetbrains-mono`, dan devDeps `vitest@^5`, `@playwright/test`, `node-html-parser`, `linkinator`. Hapus semua dependency React, Radix, framer-motion, three, dan shadcn.
- [ ] **Step 3:** Isi scripts: `dev: astro dev`, `build: astro check && astro build`, `preview: astro preview`, `test: vitest run --project unit`, `test:dist: vitest run --project dist`, `test:e2e: playwright test`.
- [ ] **Step 4:** Tulis `astro.config.mjs` berisi `site`, `trailingSlash`, `build.format`, i18n sesuai Global Constraints, `integrations: [sitemap({ i18n: { defaultLocale: "id", locales: { id: "id-ID", en: "en-US" } } })]`, dan `vite.plugins: [tailwindcss()]`.
- [ ] **Step 5:** Tulis `global.css`: `@import "tailwindcss"`, `@theme` yang memetakan token Global Constraints ke `--color-*`, `--font-sans: "Geist Variable"`, dan `--font-mono: "JetBrains Mono Variable"`. Latar `body` berupa grid garis 32px dari `--line`. Fokus terlihat (`outline 2px var(--accent)`).
- [ ] **Step 6:** Tulis `BaseLayout.astro`: `<html lang>` (`id`/`en`), title, description, canonical `new URL(path, Astro.site)`, `<link rel="alternate" hreflang="id|en|x-default">` (`x-default` = id), og:title, og:description, og:url, og:image, og:locale, dan import font Fontsource di frontmatter. Sebelum CSS, pasang inline script `is:inline`: tambah kelas `js` ke `<html>`, lalu `setTimeout(3000)` yang menghapus `js` bila `<html>` belum punya kelas `motion-ready` (pengaman bila modul animasi gagal dimuat). Slot untuk header, main (`id="main"`), dan footer, plus skip link "Langsung ke konten" / "Skip to content".
- [ ] **Step 7: Tulis test yang gagal** `tests/dist/base.test.ts`:

```ts
test("homepage id punya lang, canonical, dan hreflang", () => {
  const doc = readPage("/");
  expect(doc.querySelector("html")!.getAttribute("lang")).toBe("id");
  expect(doc.querySelector('link[rel=canonical]')!.getAttribute("href")).toBe("https://surupan.tech/");
  expect(doc.querySelector('link[hreflang=en]')!.getAttribute("href")).toBe("https://surupan.tech/en/");
  expect(doc.querySelector('link[hreflang=x-default]')!.getAttribute("href")).toBe("https://surupan.tech/");
});
test("tidak ada request font eksternal", () => {
  for (const p of allPages()) expect(readPage(p).toString()).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
});
```

- [ ] **Step 8:** Jalankan `npm run build && npm run test:dist`. Expected: build PASS, dan test hreflang FAIL sampai stub halaman memakai layout. Lengkapi stub `src/pages/index.astro` dan `src/pages/en/index.astro` dengan BaseLayout, lalu ulangi sampai PASS.
- [ ] **Step 9: Commit** `chore: replace Vite SPA with Astro scaffold and base layout`

### Task 2: Modul rute dan kamus i18n

**Files:**
- Create: `src/i18n/routes.ts`, `src/i18n/ui.ts`, `tests/unit/routes.test.ts`, `tests/unit/ui.test.ts`
- Modify: `src/layouts/BaseLayout.astro` (pakai `alternates`)

**Interfaces:**
- Produces:
  - `type Locale = "id" | "en"`
  - `type RouteKey = "home"|"work"|"workDetail"|"services"|"serviceDetail"|"sectorDetail"|"process"|"about"|"insights"|"insightDetail"|"start"`
  - `localizePath(key: RouteKey, locale: Locale, params?: { slug: string }): string`. Melempar error bila rute ber-`:slug` dipanggil tanpa slug.
  - `alternates(key: RouteKey, slugs?: Partial<Record<Locale,string>>): Record<Locale,string>`
  - `localeFromPath(pathname: string): Locale`
  - `t(locale: Locale): UiStrings`, dengan `UiStrings` berupa objek bertipe yang key-nya identik untuk id dan en (nav, CTA, label section, footer, form, 404).

- [ ] **Step 1: Tulis test yang gagal**:

```ts
expect(localizePath("home","id")).toBe("/");
expect(localizePath("home","en")).toBe("/en/");
expect(localizePath("start","id")).toBe("/mulai-proyek/");
expect(localizePath("start","en")).toBe("/en/start-a-project/");
expect(localizePath("serviceDetail","en",{slug:"systems-applications"})).toBe("/en/services/systems-applications/");
expect(() => localizePath("workDetail","id")).toThrow();
expect(alternates("serviceDetail",{id:"sistem-aplikasi",en:"systems-applications"}))
  .toEqual({id:"/layanan/sistem-aplikasi/",en:"/en/services/systems-applications/"});
expect(localeFromPath("/en/work/sipekad/")).toBe("en");
expect(localeFromPath("/karya/")).toBe("id");
expect(localeFromPath("/english-tips/")).toBe("id"); // hanya segmen "en" tepat
```

Di `ui.test.ts`, bandingkan set key bersarang `t("id")` dan `t("en")`; keduanya harus identik dan tidak ada nilai string yang kosong.

- [ ] **Step 2:** Jalankan `npm test`. Expected: FAIL karena modul belum ada.
- [ ] **Step 3:** Implementasikan `routes.ts` dari Tabel rute sebagai satu objek `Record<RouteKey, Record<Locale,string>>`, dan `ui.ts` sebagai dua objek yang dibatasi satu tipe.
- [ ] **Step 4:** Jalankan `npm test`. Expected: PASS.
- [ ] **Step 5:** BaseLayout memakai `alternates()` (atau `alternatesOverride`) untuk hreflang. `npm run build && npm run test:dist` harus PASS.
- [ ] **Step 6: Commit** `feat: i18n route map and UI dictionaries`

### Task 3: Content collections + migrasi konten

**Files:**
- Create: `src/content.config.ts`, `src/lib/content.ts`, `src/data/metrics.ts`, `src/content/work/{id,en}/{dashboard-kepegawaian,sipekad,ruang-sdm,sttpu-website}.md`, `src/content/services/{id,en}/*.md` (3+3), `src/content/sectors/{id,en}/*.md` (4+4), `src/content/insights/{id,en}/*.md` (2+2), `tests/unit/metrics.test.ts`, `tests/dist/content.test.ts`
- Move: `public/portfolio/{dashboard-kepegawaian,sipekad,ruang-sdm,sttpu-website}/*.jpeg` → `src/assets/portfolio/<slug>/`
- Delete: `public/portfolio/huora-beauty/`, `public/portfolio/metland-cikarang/`, dan file `*.svg` placeholder di `public/portfolio/*` yang tidak dipakai

**Interfaces:**
- Schema (zod lewat `astro/zod`, glob loader `**/*.md`, base `./src/content/<collection>`). Locale diambil dari segmen pertama id entri (`id/…`, `en/…`).
  - `work`: `{ key, slug, title, client, category: "system"|"website", type, year: string, summary, problem, approach, built: string[], result?: string, metricKey?: MetricKey, stack: string[], duration?: string, role?: string, cover: image(), gallery: {src: image(), caption: string}[], featured: boolean, order: number }`
  - `services`: `{ key: "systems"|"website"|"care", slug, title, summary, scope: string[], deliverables: string[], faq: {q,a}[], relatedWork: string[] (work keys), order }`
  - `sectors`: `{ key, slug, title, summary, needs: string[], services: ("systems"|"website"|"care")[], relatedWork: string[] }` (`relatedWork` boleh kosong)
  - `insights`: `{ key, slug, title, description, date: z.coerce.date(), draft: boolean }`
- `src/lib/content.ts`: `getLocalized<C>(collection: C, locale: Locale): Promise<CollectionEntry<C>[]>` (urut `order`/`date`, membuang `draft` di produksi), `counterpartSlugs(collection, key): Promise<Record<Locale,string>>`
- `src/data/metrics.ts`: `type MetricKey = "employees"|"requests"|"imports"`, `metrics: Record<MetricKey, { workKey: string; value: string; label: Record<Locale,string> }>`

- [ ] **Step 1: Tulis test yang gagal** `metrics.test.ts`:

```ts
expect(Object.keys(metrics)).toEqual(["employees","requests","imports"]);
expect(metrics.employees).toMatchObject({ workKey:"dashboard-kepegawaian", value:"140+" });
expect(metrics.requests).toMatchObject({ workKey:"sipekad", value:"227" });
expect(metrics.imports).toMatchObject({ workKey:"ruang-sdm", value:"68" });
expect(metrics.employees.label).toEqual({ id:"pegawai terkelola", en:"employees managed" });
expect(metrics.requests.label).toEqual({ id:"pengajuan diproses", en:"requests processed" });
expect(metrics.imports.label).toEqual({ id:"data, 0 error impor", en:"records, 0 import errors" });
```

- [ ] **Step 2:** Jalankan `npm test`. Expected: FAIL. Lalu implementasikan `metrics.ts` hingga PASS.
- [ ] **Step 3:** Tulis `content.config.ts` dan `lib/content.ts`.
- [ ] **Step 4:** Tulis konten. Studi kasus ditulis ulang dari deskripsi, metrik, stack, tahun, dan caption galeri di `PortfolioSection.tsx` lama. `problem`/`approach` hanya menguraikan fakta yang ada di deskripsi itu; `duration`/`role` dikosongkan. Layanan diturunkan dari `ServicesSection.tsx`/`ProcessSection.tsx` lama tanpa harga, dengan komitmen sesuai Global Constraints di layanan `care`. Halaman sektor property dan health-beauty memakai `relatedWork: []`. Insights: 2 artikel baru per bahasa (draf, 600–900 kata), topik (1) "Kapan bisnis butuh sistem internal, bukan spreadsheet" dan (2) "Apa yang harus Anda terima saat serah terima proyek software". Keduanya `draft: false` agar terlihat di preview; pemilik meninjau sebelum merge. EN ditulis natural, bukan terjemahan literal.
- [ ] **Step 5: Tulis test yang gagal** `tests/dist/content.test.ts` (bergantung halaman Task 6–7; untuk sekarang skip dengan `test.todo`, lalu aktifkan di Task 7): untuk setiap halaman di `allPages()`, teks tidak cocok `/\bRp\b|harga|pricing|\bprice\b|diskon|huora|metland|twenty eight/i`.
- [ ] **Step 6:** `npm run build` PASS (schema tervalidasi `astro check`). `npm test` PASS.
- [ ] **Step 7: Commit** `feat: content collections with migrated case studies, services, sectors, insights`

### Task 4: Shell — header, menu mobile, pengalih bahasa, footer, komponen dasar

**Files:**
- Create: `src/components/{Header,MobileMenu,LangSwitch,Footer,SectionLabel,Button,CtaBlock}.astro`, `src/scripts/menu.ts`, `tests/dist/shell.test.ts`, `playwright.config.ts`, `tests/e2e/menu.spec.ts`
- Modify: `src/layouts/BaseLayout.astro`

**Interfaces:**
- Consumes: `localizePath`, `t`, `alternates`, `contact`, `social`
- Produces: `Header {locale, alternates: Record<Locale,string>}`, `Footer {locale}`, `SectionLabel {index: string; label: string}` (render mono `01 / karya`), `Button {href: string; variant: "primary"|"ghost"; mono?: boolean}`, `CtaBlock {locale}`

Nav: Karya · Layanan · Cara Kerja · Tentang · Insights · LangSwitch (`ID | EN`, bahasa aktif diberi `aria-current`) · Button primary "Mulai proyek". Footer: kontak (WA, email), sosial, kolom Sektor (4 tautan), kolom Layanan, © tahun. Menu mobile (< 768px): tombol `aria-expanded`/`aria-controls`, panel layar penuh, Esc dan klik tautan menutup panel, fokus terkunci di dalam panel, target sentuh ≥ 44px, dan body tidak bisa di-scroll saat terbuka.

- [ ] **Step 1: Tulis test yang gagal** `shell.test.ts`: di `/` dan `/en/`, `nav a` memuat href nav sesuai `localizePath` untuk bahasa itu; tidak ada tautan `/sektor/` atau `/en/sectors/` di dalam `header`; footer memuat 4 tautan sektor; LangSwitch di `/` mengarah ke `/en/`.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:dist`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan komponen dan `menu.ts`, lalu pasang di BaseLayout.
- [ ] **Step 4:** Jalankan `npm run build && npm run test:dist`. Expected: PASS.
- [ ] **Step 5: Tulis e2e** `menu.spec.ts` (viewport 390×844, `webServer: npm run preview`, baseURL `http://localhost:4321`): klik tombol menu → panel terlihat dan `aria-expanded="true"`; tekan Escape → panel tertutup dan fokus kembali ke tombol; pada viewport 1280 tombol menu tidak terlihat.
- [ ] **Step 6:** Jalankan `npx playwright install chromium && npm run test:e2e`. Expected: PASS.
- [ ] **Step 7: Commit** `feat: site shell with header, mobile menu, language switch, footer`

### Task 5: Homepage (ID + EN)

**Files:**
- Create: `src/views/Home.astro`, `src/components/{HeroPanel,WorkCard,ServiceRow,ProcessSteps,InsightCard,ClientStrip}.astro`, `tests/dist/home.test.ts`
- Modify: `src/pages/index.astro`, `src/pages/en/index.astro`

**Interfaces:**
- Consumes: `metrics`, `getLocalized`, `localizePath`, `t`, `SectionLabel`, `Button`, `CtaBlock`
- Produces: `HeroPanel {locale}`; `WorkCard {entry: CollectionEntry<"work">; locale; size?: "lg"|"md"}`; `ServiceRow {entry: CollectionEntry<"services">; index: number; locale}`; `ProcessSteps {locale; compact?: boolean}` (5 langkah: discovery, desain, pengembangan, peluncuran, pendampingan; dipakai ulang di Task 7); `InsightCard {entry; locale}`. Semua elemen yang dianimasikan diberi atribut `data-reveal` / `data-reveal-lines` / `data-count` untuk Task 9.

Urutan section sesuai spec 6.3:
1. Hero: headline rata kiri, besar. Isinya tentang sistem yang dipakai setiap hari oleh bisnis & organisasi, tanpa kata "pemerintah". CTA "Mulai proyek" + "Lihat karya". `HeroPanel` berupa jendela UI bergaya mockup B yang menampilkan 3 metrik dari `metrics`, masing-masing dengan nama proyek, plus footer hero mono "4 karya · sistem · website · perawatan".
2. ClientStrip: logo STTPU + Pusdatin dari `public/logos/*.webp`, grayscale, opacity .6, tinggi 24–28px.
3. Karya pilihan: entri `featured`.
4. Layanan: 3 `ServiceRow`.
5. `ProcessSteps compact`.
6. Insights: 2 terbaru; section tidak dirender bila kosong.
7. `CtaBlock`.

Layout mobile: panel hero berada di bawah CTA.

- [ ] **Step 1: Tulis test yang gagal** `home.test.ts`: untuk `/` dan `/en/` — tepat satu `h1`; teks memuat `140+`, `227`, `68`; jumlah `[data-work-card]` ≥ 3 dan semua href-nya ada di `allPages()`; `h1` tidak cocok `/pemerintah|government/i`; ada tautan ke `localizePath("start", locale)`.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:dist`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan view, komponen, dan dua file halaman. Halaman cukup `<Home locale="id" />`.
- [ ] **Step 4:** Jalankan `npm run build && npm run test:dist`. Expected: PASS. Lalu buka `npm run dev`, cek visual di 390px dan 1440px terhadap mockup B (`.superpowers/brainstorm/36337-1795693843/content/visual-direction.html`).
- [ ] **Step 5: Commit** `feat: homepage in Technical Blueprint style (id/en)`

### Task 6: Karya — indeks dan studi kasus

**Files:**
- Create: `src/views/{WorkIndex,WorkDetail}.astro`, `src/components/Gallery.astro`, `src/pages/karya/index.astro`, `src/pages/karya/[slug].astro`, `src/pages/en/work/index.astro`, `src/pages/en/work/[slug].astro`, `tests/dist/work.test.ts`

**Interfaces:**
- Consumes: `getLocalized("work")`, `counterpartSlugs`, `WorkCard`, `metrics`
- Produces: `getStaticPaths` per bahasa dari `getLocalized("work", locale)`; `WorkDetail {entry; locale; next: CollectionEntry<"work">}`

Indeks memakai filter Semua / Sistem / Website. Tanpa JS, semua kartu tampil. Dengan JS, tombol filter menyembunyikan kartu lewat `hidden` dan `aria-pressed`. Detail berisi header (judul, klien, tipe, tahun, stack mono), problem, approach, daftar `built`, hasil (metrik bila ada `metricKey`), galeri `<Image>` (lebar responsif, `loading="lazy"` kecuali cover), dan tautan "proyek berikutnya". Field opsional yang kosong tidak dirender sama sekali (tanpa label kosong). Data pribadi di caption tetap seperti aslinya.

- [ ] **Step 1: Tulis test yang gagal**: `dist` memuat tepat 4 halaman detail per bahasa (`/karya/<key>/`, `/en/work/<key>/`); setiap detail punya hreflang yang saling menunjuk; tidak ada teks `undefined` atau `null`; halaman `sttpu-website` tidak memuat label durasi.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:dist`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan.
- [ ] **Step 4:** Jalankan ulang. Expected: PASS.
- [ ] **Step 5: Commit** `feat: work index and case study pages`

### Task 7: Layanan, sektor, cara kerja, tentang, insights, 404

**Files:**
- Create: views `ServicesIndex, ServiceDetail, SectorDetail, Process, About, InsightsIndex, InsightDetail, NotFound`; halaman `src/pages/{layanan/index,layanan/[slug],sektor/[slug],cara-kerja,tentang,insights/index,insights/[slug],404}.astro` dan padanan `src/pages/en/{services/index,services/[slug],sectors/[slug],process,about,insights/index,insights/[slug]}.astro`; `tests/dist/pages.test.ts`
- Modify: `tests/dist/content.test.ts` (aktifkan test dari Task 3)

**Interfaces:**
- Consumes: `getLocalized`, `counterpartSlugs`, `ProcessSteps`, `WorkCard`, `CtaBlock`, `localizePath`

Isi per halaman:
- **ServiceDetail:** scope, deliverables, karya terkait, FAQ (`<details>`), tautan ke sektor yang relevan, CtaBlock. Halaman `care` memuat SLA (1 hari kerja / hari yang sama untuk isu kritis) dan garansi 3 bulan.
- **SectorDetail:** needs, layanan yang cocok, karya terkait hanya bila `relatedWork` tidak kosong. Tidak ada kalimat klaim pengalaman di sektor tanpa karya.
- **Process:** `ProcessSteps` lengkap dengan apa yang terjadi di tiap tahap, dokumen yang diterima klien, garansi 3 bulan, kepemilikan penuh source code + akses, kerahasiaan data.
- **About:** siapa SSH, prinsip kerja, stack. Tanpa foto tim.
- **InsightDetail:** prosa dengan lebar baca ≤ 70ch.
- **404:** satu halaman `src/pages/404.astro` dua bahasa. Deteksi `localeFromPath` di klien untuk memilih teks, dengan default ID dan tautan ke `/` dan `/en/`.

- [ ] **Step 1: Tulis test yang gagal** `pages.test.ts`:
  - setiap rute di Tabel rute ada di `dist` untuk kedua bahasa, termasuk `/layanan/sistem-aplikasi/`↔`/en/services/systems-applications/` dan `/sektor/properti/`↔`/en/sectors/property/`;
  - hreflang setiap halaman resiprokal (A→B maka B→A);
  - `/layanan/perawatan/` memuat "3 bulan" dan "1 hari kerja"; `/en/services/care/` memuat "3 months" dan "1 business day";
  - `/sektor/properti/` tidak memuat `[data-work-card]`;
  - `dist/404.html` ada.
- [ ] **Step 2:** Aktifkan test larangan harga/proyek terhapus di `content.test.ts`. Jalankan `npm run build && npm run test:dist`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan.
- [ ] **Step 4:** Jalankan ulang. Expected: PASS.
- [ ] **Step 5: Commit** `feat: services, sectors, process, about, insights and 404 pages`

### Task 8: Form "Mulai proyek" → WhatsApp

**Files:**
- Create: `src/lib/whatsapp.ts`, `src/views/StartProject.astro`, `src/components/BriefForm.astro`, `src/scripts/brief-form.ts`, `src/pages/mulai-proyek.astro`, `src/pages/en/start-a-project.astro`, `tests/unit/whatsapp.test.ts`, `tests/e2e/brief-form.spec.ts`

**Interfaces:**
- Produces:
  - `type Brief = { name: string; company: string; email: string; whatsapp: string; projectType: "systems"|"website"|"care"|"unsure"; description: string; timeline?: "asap"|"1-3m"|"3-6m"|"flexible"; source?: string }`
  - `buildBriefMessage(brief: Brief, locale: Locale): string`
  - `buildWhatsAppUrl(number: string, message: string): string` → `https://wa.me/<digits>?text=<encodeURIComponent(message)>`
  - `validateBrief(input: Partial<Brief>): { ok: true; brief: Brief } | { ok: false; errors: Partial<Record<keyof Brief, string>> }`. Wajib diisi: name, company, email (format), whatsapp (≥ 9 digit setelah membuang non-digit), projectType, description (≥ 20 karakter).

Field form sesuai spec 6.7, tanpa field anggaran. Pesan dimulai dengan "Halo Surupan, saya ingin mendiskusikan proyek." (EN: "Hi Surupan, I'd like to discuss a project."), lalu satu baris per field berlabel. Field opsional yang kosong tidak ditulis. Pesan tidak memakai emoji. Submit membuka `buildWhatsAppUrl(contact.whatsappNumber, msg)` lewat `window.location.href`, bukan popup. Error ditampilkan inline dengan `aria-describedby` dan fokus ke field error pertama. Di samping form ada kontak langsung (WA display + email `mailto:`). Tanpa JS, form tetap tampil dan tautan WA langsung tetap berfungsi.

- [ ] **Step 1: Tulis test yang gagal** `whatsapp.test.ts`:

```ts
const b: Brief = { name:"Ana & Co", company:"PT A#B", email:"a@b.co", whatsapp:"0812-3456-789",
  projectType:"systems", description:"Butuh dashboard?\nBaris dua 🚀 50% lebih cepat" };
const msg = buildBriefMessage(b, "id");
expect(msg.startsWith("Halo Surupan, saya ingin mendiskusikan proyek.")).toBe(true);
expect(msg).toContain("Baris dua 🚀 50% lebih cepat");
expect(msg).not.toMatch(/undefined|null/);
expect(msg).not.toMatch(/Timeline|Sumber/);       // opsional kosong tidak ditulis
const url = buildWhatsAppUrl("6285771826637", msg);
expect(url.startsWith("https://wa.me/6285771826637?text=")).toBe(true);
expect(decodeURIComponent(url.split("?text=")[1])).toBe(msg);
expect(buildBriefMessage(b, "en").startsWith("Hi Surupan, I'd like to discuss a project.")).toBe(true);
expect(validateBrief({ ...b, description:"pendek" })).toMatchObject({ ok:false, errors:{ description: expect.any(String) } });
expect(validateBrief({ ...b, whatsapp:"12-34" }).ok).toBe(false);
expect(validateBrief(b).ok).toBe(true);
```

- [ ] **Step 2:** Jalankan `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan `whatsapp.ts`. Jalankan `npm test`. Expected: PASS.
- [ ] **Step 4:** Implementasikan view, form, dan script.
- [ ] **Step 5: Tulis e2e** `brief-form.spec.ts`: submit kosong → muncul ≥ 6 pesan error dan fokus berada di field nama; isi valid lalu submit → tangkap navigasi lewat `page.route("https://wa.me/**", r => r.abort())` + `page.waitForRequest`, dan URL request diawali `https://wa.me/6285771826637?text=`.
- [ ] **Step 6:** Jalankan `npm run build && npm run test:e2e`. Expected: PASS.
- [ ] **Step 7: Commit** `feat: project brief form that hands off to WhatsApp`

### Task 9: Lapisan animasi GSAP

**Files:**
- Create: `src/scripts/motion.ts`, `tests/e2e/motion.spec.ts`
- Modify: `src/layouts/BaseLayout.astro` (`<script>import "../scripts/motion.ts"</script>`), `src/styles/global.css` (state awal di bawah `html.js`)

**Interfaces:**
- Consumes: atribut dari Task 5–7: `data-reveal` (fade + y 16px), `data-reveal-lines` (mask per baris di headline hero), `data-count` (count-up angka sekali, nilai akhir = teks asli), `data-draw` (garis pembatas scaleX 0→1), `data-parallax` (screenshot karya, desktop saja).
- Produces: `initMotion(): void`. Di dalamnya:
  - `gsap.registerPlugin(ScrollTrigger)`;
  - `gsap.matchMedia()` dengan kondisi `(prefers-reduced-motion: reduce)` → `html.classList.add("motion-off")` lalu return;
  - `(min-width: 768px)` → semua efek;
  - `(max-width: 767px)` → hanya reveal + count, durasi 0.4s, tanpa parallax/draw.

Aturannya:
- CSS state awal hanya berlaku di `html.js:not(.motion-off) [data-reveal]{opacity:0}`.
- `initMotion` menambah kelas `motion-ready` ke `<html>` begitu animasi terpasang. Bila melempar error, `catch` menghapus kelas `js` sehingga konten tampil. Bila modul tidak pernah jalan, timeout inline dari Task 1 yang menghapus `js`.
- Astro View Transitions tidak dipakai, supaya tidak bentrok dengan ScrollTrigger (sesuai opsi "tanpa transisi" di spec 6.5).
- `count` memakai angka di dalam teks (`140+` → animasikan 0→140, sufiks tetap) dan tidak mengubah lebar layout (`font-variant-numeric: tabular-nums`, lebar min sesuai teks akhir).
- Tidak ada pin, scroll-jacking, maupun smooth-scroll.

- [ ] **Step 1: Tulis e2e yang gagal** `motion.spec.ts`:
  - context `javaScriptEnabled: false` → di `/`, setiap `[data-reveal]` punya `opacity` computed `"1"` dan teks `140+` terlihat;
  - context `reducedMotion: "reduce"` → segera setelah `load`, `[data-reveal]` ber-opacity `1` dan `html` memiliki kelas `motion-off`;
  - normal 390px → setelah scroll ke bawah, `[data-reveal]` terakhir ber-opacity `1` dalam 2 detik;
  - semua request `**/*.js` diblokir lewat `page.route` (inline script tetap jalan) → dalam 3,5 detik semua `[data-reveal]` ber-opacity `1`.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:e2e -- motion`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan.
- [ ] **Step 4:** Jalankan ulang. Expected: PASS.
- [ ] **Step 5: Commit** `feat: GSAP motion layer with mobile, reduced-motion and no-JS fallbacks`

### Task 10: SEO, redirect, dan konfigurasi Vercel

**Files:**
- Modify: `vercel.json`, `public/robots.txt`, `public/og-image.*` (dibuat ulang dalam gaya baru: 1200×630 PNG, grafit + wordmark + aksen lime), `src/layouts/BaseLayout.astro` (JSON-LD `Organization` di homepage)
- Create: `tests/dist/seo.test.ts`

**Interfaces:**
- Consumes: `allPages`, `readPage`, `alternates`

Ubah `vercel.json`:
- Pertahankan header keamanan yang ada.
- CSP baru: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me`. `'unsafe-eval'` dibuang. Bila build Astro ternyata butuh tambahan, tambahkan seminimal mungkin dan catat alasannya di pesan commit.
- `redirects` permanen: `/industri/:slug` → `/layanan/`, `/templates` → `/karya/`, `/templates/:path*` → `/karya/`.
- Tambahkan `"trailingSlash": true` agar sejalan dengan Astro.

`robots.txt` memuat `Sitemap: https://surupan.tech/sitemap-index.xml`.

- [ ] **Step 1: Tulis test yang gagal** `seo.test.ts`:
  - setiap halaman di `allPages()`: tepat satu `h1`; `title` unik di antara halaman; `meta[name=description]` panjangnya 50–170 karakter; canonical diawali `https://surupan.tech/`; setiap `hreflang` menunjuk path yang ada di `dist`; `og:image` absolut;
  - `dist/sitemap-index.xml` ada dan sitemap memuat `https://surupan.tech/en/work/sipekad/`;
  - `vercel.json` (dibaca sebagai JSON) punya redirect untuk `/industri/:slug` dan `/templates` dengan `permanent: true`, dan CSP tidak memuat `unsafe-eval`.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:dist`. Expected: FAIL.
- [ ] **Step 3:** Implementasikan.
- [ ] **Step 4:** Jalankan ulang. Expected: PASS. Lalu, dengan `npm run preview` berjalan, jalankan `npx linkinator http://localhost:4321/ --recurse --skip "^https?://(?!localhost)"`. Expected: 0 tautan internal rusak.
- [ ] **Step 5: Commit** `feat: SEO metadata, sitemap, redirects and tightened CSP`

### Task 11: QA responsif, performa, dan preview Vercel

**Files:**
- Create: `tests/e2e/responsive.spec.ts`
- Modify: file mana pun yang perlu diperbaiki berdasarkan temuan (commit terpisah per perbaikan)

- [ ] **Step 1: Tulis e2e** `responsive.spec.ts`. Untuk viewport 360×740, 390×844, 768×1024, 1280×800, 1440×900, dan setiap path dari daftar `[/, /en/, /karya/, /karya/sipekad/, /layanan/, /layanan/sistem-aplikasi/, /sektor/properti/, /cara-kerja/, /tentang/, /insights/, /mulai-proyek/, /en/start-a-project/]`, periksa:
  - `document.documentElement.scrollWidth <= window.innerWidth`;
  - semua `a, button` yang terlihat di ≤ 390px berukuran ≥ 44px tinggi atau lebar (kecuali tautan di dalam paragraf);
  - simpan screenshot ke `test-results/screens/<vw>-<slug>.png`.
- [ ] **Step 2:** Jalankan `npm run build && npm run test:e2e -- responsive`. Perbaiki setiap kegagalan sampai PASS. Tinjau screenshot terhadap Global Constraints (larangan gaya) dan mockup B.
- [ ] **Step 3:** Jalankan `npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,seo --quiet --chrome-flags="--headless"` dan ulangi untuk `/karya/sipekad/`. Expected: Performance ≥ 90, Accessibility ≥ 95, SEO 100, CLS < 0.1. Perbaiki bila di bawah target.
- [ ] **Step 4:** Jalankan semua suite: `npm test && npm run build && npm run test:dist && npm run test:e2e`. Expected: semua PASS.
- [ ] **Step 5:** Push branch (`git push -u origin feat/astro-redesign`) dan buat preview deploy dengan `vercel deploy` (bukan `--prod`). Berikan URL preview ke pemilik. Produksi tidak disentuh.
- [ ] **Step 6: Commit** perbaikan terakhir dengan pesan `fix: responsive and performance polish`
