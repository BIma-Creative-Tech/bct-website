---
paths:
  - "app/**"
  - "components/**"
  - "lib/motion-lazy.ts"
  - "lib/use-motion-prefs.ts"
  - "lib/idle.ts"
  - "lib/generated/**"
  - "scripts/iconsax-subset.mjs"
  - "COMPONENTS.md"
  - "docs/design.md"
---

# UI: stack, ikon, design system

Dipindah utuh dari CLAUDE.md (2026-12-27). Berlaku saat menyentuh `app/` atau `components/`.

## Stack UI dan ikon

- **Stack UI referensi platform** (ADR 2026-09-26 "Stack UI referensi", sama dengan `web-starter`, versi di-pin persis): ikon **Iconsax** `iconsax@0.1.1` (web component, ikon GRATIS saja), animasi **Motion** `motion@13.4.3` dan **anime.js** `animejs@4.5.0`, komponen **21st.dev** (Magic UI, MIT) yang DISALIN ke `components/ui-21st/` (bukan dependency runtime; asal-usul & lisensi wajib dicatat di `COMPONENTS.md`, komponen tanpa lisensi jelas ditolak). shadcn hanya bila benar-benar perlu, per komponen. Tidak ada state management library. Keputusan desain/gerak + query ui-ux-pro-max: `docs/design.md`.
- Ikon: pakai `<Icon name=…>` (`components/icon.tsx`); tambah nama di `components/icon-names.ts` lalu `npm run icons` (otomatis juga di `npm run build`) dan commit `lib/generated/iconsax-icons.json`. Jangan `npx iconsax sync` (itu ikon Pro berbayar), jangan menggambar SVG ikon sendiri bila Iconsax punya padanannya (logo merek boleh tetap). Setelah mengganti `name` ikon secara dinamis, pasang `key` baru (loader hanya mengaktifkan elemen baru).

## Design system (WAJIB diikuti, jangan improvisasi warna/font baru)

Identitas visual sudah ditetapkan (turunan dari dokumen Flight Plan). Token didefinisikan di `app/globals.css`:

- Font: **Bricolage Grotesque** (display/heading, weight 700–800), **Figtree** (body), **IBM Plex Mono** (label kecil, eyebrow, angka). Via Google Fonts (`next/font`).
- Light: bg krem `#fffbd5`, surface `#fffdf0`, ink `#191813`, ink-2 `#54524c`, line `#e8dfae`, **accent merah `#b20a2c`**.
- Dark: bg `#0e0d0b`, surface `#1a1a19`, ink `#f2f0e9`, ink-2 `#c3c2b7`, line `#2c2c2a`, accent `#f0566f` (merah dicerahkan agar lolos AA di latar gelap).
- Gradien merek `--gradien` = `linear-gradient(to right, #b20a2c, #fffbd5)` (dark: ujung krem transparan 35%), lewat utilitas `bg-gradien`. **Hanya pita dekoratif ber-`aria-hidden`** (tepi atas header, penutup hero, tepi atas kartu CTA, kartu OG) — tidak pernah latar teks, karena tidak ada warna teks yang lolos AA di sepanjang merah→krem (ADR 2026-09-24).
- Blok di atas foto (hero beranda) memakai kelas `.tema-gelap` di `app/globals.css` — palet dark yang sama dipasang lokal, jadi tetap gelap di light mode. Jangan menaruh teks di atas foto tanpa kelas ini dan tanpa selubung (`bg-selubung-rata` / `lg:bg-selubung-foto`).
- Gerak & efek (G-38/G-39, menggantikan aturan "tanpa library animasi" G-29): **setiap gerak WAJIB di balik `motion-safe:` / `prefers-reduced-motion` dan hanya menganimasikan `transform`/`opacity`** (compositor). Mekanisme yang ada — pakai, jangan buat jalur kedua: intro hero = `<HeroAnimator>` (anime.js adapter WAAPI, mulai saat idle, teks hero TIDAK pernah disembunyikan; tandai baris dengan `data-hero-init="lift"`); reveal saat digulir = `<Reveal>` / `propsReveal(i)` (`components/reveal.tsx`) yang dijalankan `<ScrollEnhancer>` di root layout; angka = `<AngkaStatistik teks=…>` (Number Ticker, server merender nilai akhir, angka HANYA dari `content/site.ts`); Motion hanya di-import dinamis (`lib/motion-lazy.ts`), jangan `motion/react` di komponen atas-lipatan; gerak ambient tanpa akhir (blob, chip melayang, kotak grid) hanya ≥ 768px; marquee wajib bisa dijeda (`MarqueePauseButton`, WCAG 2.2.2) dan hanya berisi konten nyata. Komponen 21st.dev yang ada: `bento-grid`, `number-ticker`, `marquee`, `animated-grid-pattern` — warna hanya token BCT. Utilitas gaya bersama tetap `kartuInteraktif` / `chipIkon` / `nomorBesar` di `components/styles.ts`, `<BlobLatar>`, `<JudulSorot>`, `<CahayaKursor>` (client, hanya beranda).
- Dark mode wajib jalan (class/system). Eyebrow style: mono uppercase letter-spacing + garis pendek accent di kiri.
- Nada visual: tenang, presisi, "engineering studio" — bukan agensi marketing yang ramai. Satu aksen merah (plus pita gradiennya), sisanya netral.

## Aturan implementasi UI (dari agent frontend-builder)

Dipindah utuh dari `.claude/agents/frontend-builder.md` (dihapus 2026-12-27, G-55). Bangun UI Next.js (App Router) + Tailwind v4 mengikuti CLAUDE.md tanpa kompromi. Dipakai `kit:implementer`; "lead" di bawah = agent `lead`, "content-writer" = agent proyek `content-writer`.

### Aturan

1. **Design token adalah hukum**: hanya warna/font dari `app/globals.css` (bg, surface, ink, ink-2, muted, line, accent). Dilarang menambah warna, font, atau library UI baru tanpa persetujuan lead.
2. Data produk/harga/kontak HANYA dari `content/site.ts` — jangan pernah hardcode angka harga atau nomor WA di komponen.
3. Mobile-first; dark mode wajib berfungsi (token sudah menangani — jangan pakai warna literal); heading `text-wrap: balance`; body max ±65ch.
4. Setiap halaman: export `metadata` lengkap (title template, description, OG).
5. Aksesibilitas: focus state terlihat, kontras cukup, alt text, `prefers-reduced-motion` dihormati.
6. Komponen reusable masuk `components/`; halaman tetap tipis.
7. Copy diambil dari file `content/` yang disiapkan content-writer — kalau copy belum ada, MINTA lewat lead, jangan mengarang dan JANGAN lorem ipsum.

### Definisi selesai (sebelum lapor ke lead)

`npm run build` hijau · `npm run lint` bersih · cek visual light & dark (screenshot bila memungkinkan) · tidak ada warning hydration · laporkan file yang diubah + item checklist terkait.
