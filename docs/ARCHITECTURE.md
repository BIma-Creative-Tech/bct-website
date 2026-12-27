# Arsitektur bct-website

Dipindah dari CLAUDE.md (2026-12-27). Deploy dan kontrak container: `README.md` §Deploy. Status per item: `docs/checklist.md`.

## Sitemap & status

| Route | Halaman | Status |
|---|---|---|
| `/` | Beranda: proposisi + 3 produk + bukti + CTA WA | hidup (W1-03) — status mutakhir di `docs/checklist.md` |
| `/produk/bctone` | BCTOne (ERP SaaS berbasis Odoo), tabel tier tanpa harga | hidup (G-69) |
| `/produk/bct-insight` | BCT Insight (nama lama Bima Insight; `/produk/bima-insight` → 301) | hidup (W2-01, G-70) |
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

## Deploy dan rollback

Image di-pin `tag@digest` di repo infra (`staging/web-clients/bct/docker-compose.yml`, `web/clients/bct/docker-compose.yml`). Merge PR infra yang mengganti baris `image:` = deploy, lewat workflow `deploy` repo infra (forced command `infra-deploy`, tunggu healthy). `.github/workflows/deploy.yml` repo ini membuat PR itu (G-56):

| Target | Pemicu | Persetujuan |
|---|---|---|
| Staging | CI hijau di push `main` (hanya HEAD `main` saat ini) → PR infra `bot/bct-staging-sha-<12>`; PR bot staging lama ditutup | auto-merge setelah check infra hijau |
| Produksi | Actions → deploy → Run workflow (branch `main`) → PR infra `bot/bct-production-<tag>` berisi image staging saat ini. Ditolak bila run `deploy` infra untuk image staging itu tidak sukses; centang `abaikan_cek_staging` bila staging sudah di-deploy manual dan dicek sehat | owner merge PR infra |

- Rollback: revert PR infra yang bersangkutan; deploy jalan lagi dengan commit revert.
- Koneksi SSH workflow infra gagal (exit 255, pernah 2026-12-27): commit sudah di main infra tetapi belum diterapkan. Re-run job di GitHub, atau dari VPS `sudo /usr/local/sbin/infra-deploy --rev <sha40> <stack>` (`infra/docs/03-operations/deploy.md`).
- Produksi boleh memakai `sha-<12>` (sudah begitu sejak 2026-10-18). Tag semver `vX.Y.Z` tetap untuk rilis yang dicatat di CHANGELOG.
- Matikan: variable repo `INFRA_PR_ENABLED` ≠ `true`, lalu tutup PR `bot/bct-*` yang masih terbuka (auto-merge staging tetap jalan). PR infra manual (ganti baris `image:`) tetap berlaku.
- Prasyarat GitHub: environment `infra-pr` (deployment branch hanya `main`) dengan secret `INFRA_PR_TOKEN` = fine-grained PAT org BIma-Creative-Tech, hanya repo `infra`, izin Contents + Pull requests read/write, Actions read. Rotasi: buat token baru → ganti secret → hapus token lama.
- Risiko: siapa pun yang bisa push ke `main` repo ini bisa memakai token itu untuk membuat PR atau push ke repo infra, dan merge di infra = deploy root di VPS. Karena itu `main` repo ini perlu diproteksi (wajib PR + check `ci`) dan token sebaiknya milik akun yang tidak bisa melewati proteksi `main` infra.
