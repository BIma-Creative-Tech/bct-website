---
paths:
  - "app/**"
  - "components/**"
  - "content/**"
  - "lib/site.ts"
  - "assets/fonts/**"
---

# Rute hidup dan aset SEO

Dipindah utuh dari CLAUDE.md (2026-12-27). Tabel sitemap & status ada di `docs/ARCHITECTURE.md`.

**Rute hidup dibaca dari `content/rute.ts`** (`RUTE_HIDUP` + `ruteHidup()`/`saringTautan()`/`tautanHidup()`) — satu-satunya sumber; nav, footer, CTA, `app/not-found.tsx`, dan `app/sitemap.ts` semuanya memakainya, jadi menghidupkan `/studi-kasus` atau `/insight` cukup satu baris di berkas itu. Jangan membuat daftar rute kedua. Batas yang perlu diketahui: aturan ini belum dipaksakan mesin (G-23) — tautan literal ke rute mati masih lolos lint/tsc/build.

**Aset SEO sudah ada (W3-01), jangan dibuat ulang:** `app/sitemap.ts` → `/sitemap.xml` (8 `<loc>` dari `RUTE_HIDUP`), `app/robots.ts` → `/robots.txt`, `app/icon.tsx` → favicon, dan delapan `opengraph-image.tsx` (root + `/pricing` + `/tentang` + `/kontak` + `/privasi` + 3 `/produk/*`) → kartu OG 1200×630 lewat `components/og/`. Fontnya di `assets/fonts/`, bukan `public/`. Semua URL absolut (metadataBase, canonical, og:url, kartu OG, sitemap, robots) mengikuti env `SITE_URL` saat request (`lib/site.ts`) — tidak ada domain hard-coded. `/favicon.ico` sendiri tetap 404 (Next melarang favicon dirender kode) — keputusan menunggu owner di W3-01.
