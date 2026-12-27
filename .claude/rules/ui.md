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

Identitas visual mengikuti ADR G-67 (referensi gch.co.id). Token didefinisikan di `app/globals.css`:

- Font: **Plus Jakarta Sans** untuk semua peran (`font-display`/`font-body`/`font-mono`), lewat `next/font`. `<h1>`/`<h2>` weight 400, frasa sorot 700 merah. Kartu OG masih memakai font di `assets/fonts/`.
- **Hanya tema gelap**: bg `#0b0b0d`, bg-dalam `#060607`, surface `#141418`, ink `#f5f5f6`, ink-2 `#a3a3ab`, muted `#8a8a94`, line `#26262b`, accent `#fc1820`. Latar tombol berteks putih WAJIB `accent-isi` `#d9121a` (putih di atas `accent` hanya 4:1).
- `bg-gradien` hanya dekoratif; `bg-pita` = latar pita CTA penutup.
- Logo klien (`klien` di `content/site.ts`) tampil di petak terang `bg-ink`, tidak diwarnai ulang.
- Tata letak (G-66): kepala section beranda = `<KepalaDuaKolom>`; frasa beraksen di judul lewat field `sorot` di copy + `<JudulSorot>`; bidang gambar tanpa foto = `components/ilustrasi-beranda.tsx` (tanpa data karangan).
- Hero halaman menu = foto penuh + remah roti lewat field `foto`/`remah` di `HeroCopy` (G-63); foto baru digelapkan dulu (kecerahan ±0,62) dan asalnya dicatat di `docs/decisions.md`.
- Teks di atas foto wajib memakai selubung (`bg-selubung-rata` / `lg:bg-selubung-foto`).
- Gerak & efek (G-38/G-39, menggantikan aturan "tanpa library animasi" G-29): **setiap gerak WAJIB di balik `motion-safe:` / `prefers-reduced-motion` dan hanya menganimasikan `transform`/`opacity`** (compositor). Mekanisme yang ada — pakai, jangan buat jalur kedua: intro hero = `<HeroAnimator>` (anime.js adapter WAAPI, mulai saat idle, teks hero TIDAK pernah disembunyikan; tandai baris dengan `data-hero-init="lift"`); reveal saat digulir = `<Reveal>` / `propsReveal(i)` (`components/reveal.tsx`) yang dijalankan `<ScrollEnhancer>` di root layout; angka = `<AngkaStatistik teks=…>` (Number Ticker, server merender nilai akhir, angka HANYA dari `content/site.ts`); Motion hanya di-import dinamis (`lib/motion-lazy.ts`), jangan `motion/react` di komponen atas-lipatan; gerak ambient tanpa akhir (blob, kotak grid) hanya ≥ 768px, kecuali orbit BCT System (permintaan owner, G-60) yang jalan di semua ukuran dan wajib punya sakelar jeda. Komponen 21st.dev yang ada: `number-ticker`, `animated-grid-pattern`, `orbiting-circles`, `animated-beam` — warna hanya token BCT. Utilitas gaya bersama tetap `kartuInteraktif` / `chipIkon` / `nomorBesar` di `components/styles.ts`, `<BlobLatar>`, `<JudulSorot>`, `<CahayaKursor>` (client, hanya beranda).
- Eyebrow: uppercase tebal ber-letter-spacing + titik accent di kiri (`<Eyebrow>`).
- Nada visual: tenang, presisi, "engineering studio" — bukan agensi marketing yang ramai. Satu aksen merah (plus pita gradiennya), sisanya netral.

## Aturan implementasi UI (dari agent frontend-builder)

Dipindah utuh dari `.claude/agents/frontend-builder.md` (dihapus 2026-12-27, G-55). Bangun UI Next.js (App Router) + Tailwind v4 mengikuti CLAUDE.md tanpa kompromi. Dipakai `kit:implementer`; "lead" di bawah = agent `lead`, "content-writer" = agent proyek `content-writer`.

### Aturan

1. **Design token adalah hukum**: hanya warna/font dari `app/globals.css` (bg, surface, ink, ink-2, muted, line, accent). Dilarang menambah warna, font, atau library UI baru tanpa persetujuan lead.
2. Data produk/harga/kontak HANYA dari `content/site.ts` — jangan pernah hardcode angka harga atau nomor WA di komponen.
3. Mobile-first; jangan pakai warna literal; heading `text-wrap: balance`; body max ±65ch.
4. Setiap halaman: export `metadata` lengkap (title template, description, OG).
5. Aksesibilitas: focus state terlihat, kontras cukup, alt text, `prefers-reduced-motion` dihormati.
6. Komponen reusable masuk `components/`; halaman tetap tipis.
7. Copy diambil dari file `content/` yang disiapkan content-writer — kalau copy belum ada, MINTA lewat lead, jangan mengarang dan JANGAN lorem ipsum.

### Definisi selesai (sebelum lapor ke lead)

`npm run build` hijau · `npm run lint` bersih · cek visual desktop & mobile (screenshot bila memungkinkan) · tidak ada warning hydration · laporkan file yang diubah + item checklist terkait.
