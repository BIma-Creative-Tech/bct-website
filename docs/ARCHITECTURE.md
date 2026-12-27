# Arsitektur bct-website

Dipindah dari CLAUDE.md (2026-12-27). Deploy dan kontrak container: `README.md` §Deploy. Status per item: `docs/checklist.md`.

## Sitemap & status

| Route | Halaman | Status |
|---|---|---|
| `/` | Beranda: proposisi + 3 produk + bukti + CTA WA | hidup (W1-03) — status mutakhir di `docs/checklist.md` |
| `/produk/bima-insight` | Bima Insight | hidup (W2-01) |
| `/produk/odoo` | Implementasi Odoo + Odoo Care | hidup (W2-01) |
| `/produk/web-apps` | Paket web & custom apps | hidup (W2-01) |
| `/pricing` | Daftar paket tanpa angka harga (G-64) | hidup (W2-02); PDF rate card (W2-11) perlu ditinjau ulang owner |
| `/work` | Work: sepuluh proyek (company profile + tambahan owner) + logo klien | hidup (G-67, G-58) |
| `/tentang` | Sejarah BCT, cara kerja, tiga mesin | hidup (W2-04) |
| `/insight` | Blog/artikel pendek (MDX) | belum (W2-06) |
| `/privasi` | Kebijakan privasi: form kontak, Turnstile (bila aktif), analitik Umami, jalur pertanyaan data (form + WA, **tanpa alamat email**) | hidup (G-48); copy `content/copy/privasi.ts` |
| `/kontak` | Form lead + WA | hidup (W2-05); `POST /api/lead` → email SMTP ke `info@` (kanal primer, `CONTACT_ENABLED=true` + `SMTP_*`) + webhook opsional `LEAD_WEBHOOK_URL`; tanpa kanal → 503 (G-41, menggantikan G-17); anggaran kirim 20/jam situs + 3/hari per IP (G-42), Cloudflare Turnstile opsional `TURNSTILE_SITE_KEY`+`TURNSTILE_SECRET_FILE` (G-43), jebakan honeypot tidak pernah diteruskan (G-44) |

Aturan rute dan aset SEO: `.claude/rules/rute-seo.md`.

## Backlog sprint (kerjakan berurutan)

- **W1 — Struktur & copy:** finalisasi copywriting semua halaman di `content/`, layout + nav + footer, halaman beranda utuh.
- **W2 — Semua halaman:** produk ×3, pricing, studi kasus, tentang, kontak (form → `/api/lead` → email SMTP primer + webhook opsional (G-41) + link WA; **bukan** `mailto:` — ADR 2026-08-24 melarang alamat email terbit ke HTML), insight (MDX list + detail).
- **W3 — Poles & rilis:** SEO (metadata per halaman, sitemap.xml, robots, OG image), Umami, aksesibilitas, uji mobile, deploy VPS (Traefik) + domain.

**Definition of Done situs:** live di domain sendiri · semua halaman konten nyata · form & tombol WA teruji · Lighthouse mobile ≥ 90 semua kategori · rate card PDF (W2-11, ditinjau ulang sejak G-64) · analytics mencatat.
