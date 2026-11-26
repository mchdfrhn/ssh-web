# Redesign Website Surupan Software House (SSH) — Astro

Tanggal: 2026-11-26 · Status: draft untuk persetujuan (sudah memuat jawaban pemilik atas builder check)

## 1. Intent & alasan

Website sekarang (Vite + React SPA, `src/`) terasa generik / "AI slop": dark mode dengan mesh gradient, orb melayang, badge ✨, headline gradient rata tengah, font Inter, 13 section berbobot sama, partikel 3D dan custom cursor tanpa makna. Positioning-nya juga menyasar UMKM penawar harga (tabel harga Rp 750rb, "tanpa harga agency", referral, exit-intent popup, template library murah).

Pemilik ingin **naik kelas ke pasar yang lebih serius** — bisnis menengah, brand yang sedang tumbuh, institusi, developer properti, klinik grup — klien yang memandang software sebagai investasi dan menilai vendor dari kredibilitas & cara kerja. Tetapi jangkauannya harus **luas**: tidak boleh terbaca sebagai "vendor pemerintah" atau "spesialis satu sektor".

Sukses = calon klien serius memahami dalam 10 detik bahwa SSH adalah tim engineer yang membangun sistem yang benar-benar dipakai, bisa memeriksa bukti (studi kasus) sendiri, lalu mengirim brief proyek. Klien penawar tersaring tanpa SSH perlu memajang harga.

## 2. Goals / non-goals / anti-goals

**Goals**
- Identitas visual khas: arah **"Technical Blueprint"** (dipilih pemilik dari 3 mockup).
- Jualan utama: **sistem & aplikasi bisnis**; website brand & marketing sebagai layanan kedua.
- Situs kaya informasi lewat halaman terpisah; homepage tetap padat (±6–7 section).
- Dua bahasa: Indonesia (default) dan Inggris.
- Animasi dengan **GSAP**, tetap mulus dan rapi di mobile.
- SEO & performa lebih baik dari SPA sekarang.

**Non-goals**
- Tidak ada harga di website, dalam bentuk apa pun.
- Tidak ada portal klien, kalkulator estimasi, CMS eksternal, atau blog engine dinamis.
- Tidak mengubah `sales-templates/`, brosur, flyer, brand guide, atau file non-website lain di repo.

**Anti-goals** (gagal meski "jalan")
- Kembali ke klise: gradient text, orb, glassmorphism, neon, badge ✨, ikon generik di kartu 3 kolom.
- Terkesan murah/promo: harga, diskon, "gratis!", referral, popup exit-intent, sticky CTA agresif.
- Terkesan sempit: hero/homepage yang membingkai SSH sebagai vendor pemerintah atau satu industri.
- Angka/klaim karangan. Semua angka harus berasal dari data proyek nyata.
- Animasi yang membuat mobile patah-patah, layout bergeser, atau konten tak terbaca tanpa JS.

## 3. Constraints

- Hosting di **Vercel** (CLI & MCP sudah ter-setup, akun personal `mchdfrhn`). Domain resmi website baru: **`https://surupan.tech`** (canonical, hreflang, sitemap, og:url). `public/sitemap.xml` lama masih memakai `ssh-dev.com` — diganti. Redirect dari `ssh-dev.com` di luar scope kode (diatur di Vercel/DNS bila domain itu masih aktif).
- `vercel.json` punya CSP ketat (`font-src 'self'`, `connect-src 'self' https://wa.me …`, `form-action 'self' https://wa.me`). Karena itu font harus **self-hosted**, GSAP dibundel lokal (bukan CDN). CSP disesuaikan seperlunya untuk Astro; header keamanan lain dipertahankan.
- Form konsultasi sekarang mengirim via **WhatsApp** (`wa.me/6285771826637` dengan pesan terformat, `src/components/ConsultationForm.tsx`). Mekanisme ini dipertahankan (tanpa backend baru).
- Env vars yang ada (`VITE_CONTACT_*`, `VITE_SOCIAL_*`, lihat README) dipetakan ke `PUBLIC_*` di Astro.
- Aset yang dipakai ulang: `public/brand/*` (logo, icon), `public/portfolio/*` (screenshot proyek), `public/logos/*`, favicon, og-image.
- `prefers-reduced-motion` wajib dihormati.

## 4. Approaches (dipertimbangkan)

1. **Tetap Vite + React SPA + i18n + plugin prerender.** Migrasi paling ringan, tetapi SEO dua bahasa harus diakali, dan seluruh React dimuat di HP untuk halaman yang isinya konten.
2. **Astro (dipilih pemilik).** Situs konten statis multi-halaman, routing i18n bawaan, studi kasus & insights sebagai Markdown/MDX lewat content collections, GSAP natural, React islands hanya bila perlu. Paling ringan di mobile dan terbaik untuk SEO. Trade-off: scaffold ulang; efek 3D lama dibuang (memang tidak sesuai arah visual).
3. **Next.js App Router.** Mampu, tapi fitur server tak dibutuhkan untuk company profile; lebih berat dari Astro tanpa keuntungan jelas.

Pilihan: **Astro**, karena situs baru adalah konten dua bahasa yang banyak dan harus mulus di HP.

## 5. Keputusan pemilik (as decided)

- Pasar: "tengah-tengah" — serius, tapi bukan hanya pemerintah; jangkauan luas.
- **Pricing dihapus total.** CTA utama = diskusi/konsultasi proyek.
- Hapus: copy "tanpa harga agency", Referral, Exit-intent popup, Template Library (`/templates`) dari situs publik.
- Fokus jualan: **sistem & aplikasi di depan, website brand sebagai layanan kedua**.
- Halaman tambahan: studi kasus, layanan detail, cara kerja, tentang, insights, kontak/mulai proyek; halaman sektor dipertahankan tapi **tidak di-highlight** (bukan di menu utama/hero).
- Sektor diganti menjadi: **Pemerintahan & Instansi, Pendidikan, Properti, Kesehatan & Kecantikan** (menggantikan F&B, Klinik, Distributor).
- Dua bahasa (ID/EN). Animasi GSAP. Mobile harus tetap bagus.
- Arah visual **B — Technical Blueprint**: latar grafit gelap (bukan neon), grid teknis halus, label monospace, potongan UI sistem nyata sebagai visual hero.
- Panel hero memakai **angka nyata** dari data portofolio, tanpa angka karangan.
- **Huora Beauty dan Metland Cikarang tidak ditampilkan** (proyek dibayar tetapi tidak jadi diluncurkan) — dihapus dari karya, hero, dan hitungan proyek.
- **Garansi 3 bulan** bugfix & maintenance setelah serah terima (sama dengan proposal di `sales-templates/`; menggantikan "30 hari" di situs lama). [Pilihan Claude atas permintaan pemilik.]
- **Klien mendapat kepemilikan penuh source code** dan akses lengkap saat serah terima, plus dokumen handover.
- Waktu respons layanan Perawatan: **maksimal 1 hari kerja** untuk isu umum; isu kritis (situs/sistem mati) direspons di hari yang sama pada jam kerja. [Pilihan Claude; pemilik bisa koreksi.]
- Form tidak menanyakan kisaran anggaran.
- Warna aksen: **lime `#C6F432`** (dicoba dulu; harus mudah diganti lewat satu token).
- Domain: **surupan.tech**.
- Framework: **Astro**.

## 6. Desain

### 6.1 Arsitektur & stack
- Astro (versi stable terbaru) output **static**, adapter Vercel hanya jika nanti dibutuhkan (tidak untuk scope ini).
- TypeScript, Tailwind CSS (sudah familiar di repo) untuk utility; design tokens sebagai CSS custom properties.
- **Astro i18n routing**: `defaultLocale: "id"`, `locales: ["id","en"]`, `prefixDefaultLocale: false` → `/…` (ID) dan `/en/…` (EN). `hreflang` + canonical per halaman, language switcher mempertahankan halaman yang sama.
- **Content collections** (Markdown/MDX + schema zod): `work` (studi kasus), `services`, `sectors`, `insights`. Satu file per bahasa (mis. `work/id/sipekad.md`, `work/en/sipekad.md`). String UI di dictionary `src/i18n/{id,en}.ts`.
- GSAP + ScrollTrigger (paket npm `gsap`), dimuat sebagai script modul per halaman. React island hanya untuk form brief bila lebih mudah; boleh juga vanilla.
- Font self-hosted: **Geist** (sans) + **JetBrains Mono** (mono) via Fontsource, `font-display: swap`, subset latin, preload 1–2 file kritis.
- `@astrojs/sitemap` menggantikan `public/sitemap.xml` statis; `robots.txt` diperbarui.
- Proyek Astro **menggantikan** aplikasi Vite di root repo (`src/`, `index.html`, `vite.config.ts`, dll.). Kode lama tetap ada di git history. File non-website di root (brosur, brand guide, `sales-templates/`, `social/`, `templates-preview/`) tidak disentuh.

### 6.2 Peta halaman (ID; EN mirror di `/en/…`)
| Rute | Isi |
|---|---|
| `/` | Homepage (6.3) |
| `/karya` | Indeks studi kasus, filter Sistem / Website |
| `/karya/[slug]` | Studi kasus: konteks & masalah, pendekatan, apa yang dibangun, hasil (angka nyata), tech stack, galeri screenshot, durasi/tahun, tautan live bila ada, proyek berikutnya |
| `/layanan` | Ringkasan layanan |
| `/layanan/sistem-aplikasi` | Sistem informasi, dashboard, aplikasi internal, integrasi (mis. WhatsApp API): ruang lingkup, deliverable, contoh karya, FAQ |
| `/layanan/website` | Website brand & marketing |
| `/layanan/perawatan` | Maintenance & monitoring: SLA, apa yang dipantau, pengembangan lanjutan (tanpa harga) |
| `/cara-kerja` | Discovery → desain → pengembangan → peluncuran → pendampingan; dokumen yang diterima klien, garansi, kepemilikan kode, keamanan & kerahasiaan data |
| `/tentang` | Siapa SSH, prinsip kerja, stack, tim |
| `/insights`, `/insights/[slug]` | Artikel; ditulis ulang untuk pasar baru |
| `/sektor/[slug]` | Pemerintahan & Instansi, Pendidikan, Properti, Kesehatan & Kecantikan — masalah khas sektor + karya relevan (Properti dan Kesehatan & Kecantikan belum punya karya yang bisa ditampilkan: halaman itu menjelaskan kebutuhan sektor dan layanan yang cocok tanpa studi kasus, tanpa klaim pengalaman spesifik). Diakses dari footer & halaman layanan, **bukan** menu utama |
| `/mulai-proyek` | Form brief → WhatsApp |
| 404 | Halaman 404 bergaya sama, dua bahasa |

Slug EN: `/en/work`, `/en/services/…`, `/en/process`, `/en/about`, `/en/insights`, `/en/sectors/…`, `/en/start-a-project`.

Navigasi utama: Karya · Layanan · Cara Kerja · Tentang · Insights · [ID|EN] · tombol "Mulai proyek".

Redirect permanen dari URL lama: `/industri/fnb`, `/industri/klinik`, `/industri/distributor` → `/layanan`; `/templates` → `/karya`. Anchor lama (`/#portfolio`, `/#contact`) cukup jatuh ke homepage.

### 6.3 Homepage (urutan)
1. **Hero** — headline tegas tentang membangun sistem yang dipakai setiap hari oleh bisnis & organisasi (bukan pemerintah saja), sub-copy singkat, CTA "Mulai proyek" + "Lihat karya". Kanan/bawah: **panel "live system"** bergaya UI asli berisi metrik nyata yang dirotasi: *140+ pegawai terkelola* (Dashboard Kepegawaian), *227 pengajuan diproses* (SIPEKAD), *68 data, 0 error impor* (RuangSDM). Footer hero: jumlah proyek live dan spektrum klien (tanpa menonjolkan satu sektor).
2. **Bukti** — strip logo klien (STTPU, Pusdatin) kecil dan tenang, tidak sebagai badge headline.
3. **Karya pilihan** — 3–4 studi kasus besar (campuran sistem & website), tiap kartu: screenshot, masalah → hasil satu baris, stack → ke `/karya/[slug]`.
4. **Layanan** — 3 baris bernomor (Sistem & Aplikasi, Website Brand, Perawatan), bukan kartu ikon.
5. **Cara kerja ringkas** — 4–5 langkah horizontal (vertikal di mobile) → `/cara-kerja`.
6. **Insights terbaru** — 2–3 artikel (disembunyikan jika belum ada artikel EN/ID yang layak).
7. **CTA penutup** — ajakan brief proyek → `/mulai-proyek`.

Dibuang dari homepage: TechMarquee berjalan, Validation, IndustryCards, Pricing, FAQ panjang (FAQ pindah ke halaman layanan), Referral, BlogSection lama, StickyCTA, ExitIntentPopup, CustomCursor, scene 3D.

### 6.4 Sistem visual "Technical Blueprint"
- **Warna**: latar grafit `#0E0F0C`, permukaan `#15161280`/`#1A1B17`, teks `#E8E6DF`, teks redup `#8A8A80`, garis `#FFFFFF15–22`. **Satu warna aksen** saja, dipakai hemat (CTA, label, bar data). Aksen: lime `#C6F432` sebagai satu token `--accent` (teks di atas lime berwarna grafit untuk kontras).
- **Tipografi**: Geist untuk headline/body (headline besar, tracking rapat, rata kiri); JetBrains Mono untuk label, metadata, angka, nav sekunder. Tidak ada gradient text.
- **Grid**: grid 12 kolom; latar garis grid halus 32px; garis pembatas tipis antar section; penomoran section bergaya mono (`01 / karya`).
- **Visual**: screenshot sistem asli dibingkai sebagai "jendela" UI; potongan UI/diagram skematik sebagai ilustrasi; tidak ada ilustrasi 3D, stok foto, atau ikon dekoratif generik.
- **Copy**: lugas, spesifik, tanpa hype; angka dan istilah teknis di tempat yang tepat. EN ditulis natural, bukan terjemahan literal.

### 6.5 Animasi (GSAP)
- Hero: reveal headline per baris (mask), panel UI "menyala" (bar data mengisi, angka count-up sekali).
- Scroll: reveal section ringan (fade + translate kecil) via ScrollTrigger; garis grid/pembatas "tergambar"; screenshot karya parallax halus di desktop.
- Transisi antar halaman: Astro View Transitions (fade/slide singkat) bila tidak bentrok dengan GSAP; kalau bentrok, tanpa transisi.
- **Mobile**: animasi disederhanakan via `gsap.matchMedia()` — tanpa parallax/pin, durasi lebih pendek, hanya `transform`/`opacity`, tidak ada scroll-jacking/smooth-scroll library. Konten terlihat penuh tanpa JS (progressive enhancement: state awal tersembunyi hanya diterapkan setelah JS jalan).
- `prefers-reduced-motion: reduce` → semua animasi mati, konten langsung tampil.

### 6.6 Mobile
- Mobile-first, diuji di 360px, 390px, 768px, 1280px, 1440px.
- Nav mobile: menu layar penuh, target sentuh ≥ 44px, language switcher di dalam menu.
- Panel hero di mobile berada di bawah headline, ukuran ringkas, tetap terbaca.
- Tabel/grid berubah jadi tumpukan; tidak ada horizontal scroll tak disengaja.
- Target performa (Lighthouse mobile, halaman utama & satu studi kasus): Performance ≥ 90, Accessibility ≥ 95, SEO 100, CLS < 0.1.

### 6.7 Form "Mulai proyek"
Field: nama, perusahaan/organisasi, email, WhatsApp, jenis proyek (Sistem & aplikasi / Website / Perawatan / Belum yakin), deskripsi singkat (masalah yang ingin diselesaikan), timeline (pilihan), sumber tahu SSH (opsional). Tidak ada field anggaran. Penyaringan dilakukan lewat copy dan pertanyaan yang spesifik tentang kebutuhan. Validasi di klien. Submit → buka `wa.me/<nomor dari env>` dengan pesan terformat (bahasa mengikuti locale). Tampilkan juga email & WhatsApp langsung sebagai alternatif.

### 6.8 Konten awal
- **Studi kasus (4)**: Dashboard Kepegawaian PUSDATIN, SIPEKAD, RuangSDM STT PU Jakarta, Website Resmi STTPU. Sumber: data & gambar di `src/components/PortfolioSection.tsx` dan `public/portfolio/` (termasuk perubahan `ruang-sdm` yang belum di-commit). Narasi ditulis ulang dari data yang ada; **tidak menambah angka atau fakta yang tidak ada di data**. Field tanpa data (mis. durasi, peran) opsional di schema dan tidak dirender bila kosong; pemilik bisa menambah fakta per proyek nanti. Data pribadi di screenshot tetap tersensor seperti aslinya.
- Karena karya website brand tinggal STTPU, kartu "Karya pilihan" di homepage menampilkan 3–4 karya yang ada; filter Sistem/Website di `/karya` tetap ada.
- **Layanan**: diturunkan dari `ServicesSection.tsx` & proses dari `ProcessSection.tsx`, ditulis ulang tanpa harga dan nada UMKM.
- **Insights**: artikel lama bernada UMKM ("5 Alasan UMKM Butuh Website…") tidak dipindahkan. Disiapkan 2 artikel awal baru per bahasa yang relevan dengan pasar baru (draf oleh builder, ditinjau pemilik), atau section/halaman insights disembunyikan sampai ada artikel.
- **Tentang/tim**: kerangka disiapkan; detail tim (nama, foto, peran) perlu diisi pemilik — sampai ada, tampilkan prinsip kerja & stack tanpa foto tim.

## 7. Diserahkan ke builder
- Struktur folder Astro, nama komponen, cara loading GSAP per halaman.
- Detail spacing, skala tipe, breakpoints, timing/easing animasi selama sesuai 6.4–6.5.
- Penyesuaian CSP minimal agar Astro & View Transitions berjalan.
- Bentuk persis kartu, panel hero, dan galeri studi kasus, mengikuti mockup B (`.superpowers/brainstorm/…/visual-direction.html`).
- Rilis: dikerjakan di **branch terpisah** dengan preview deploy Vercel; `main`/produksi tetap menyajikan situs lama sampai pemilik menyetujui preview.
- Pengujian: build tanpa error, cek link internal & hreflang, Lighthouse mobile, uji visual di breakpoint di 6.6, uji reduced-motion & tanpa JS.
