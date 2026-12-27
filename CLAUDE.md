# bct-website — Website resmi PT Bima Creative Tech (BCT)

Website company profile + aset jualan BCT. **Tujuan tunggal halaman apa pun: mengubah pengunjung menjadi chat WhatsApp.** Semua keputusan desain/konten diukur terhadap tujuan itu.

## Konteks bisnis (baca dulu)

- BCT = studio IT solo (Ade), produk: **BCTOne** (ERP SaaS berbasis Odoo, tier UMKM/Bisnis/Enterprise, trial 3 bulan), **BCT Insight** (nama baru dari Bima Insight; BOT Agent baca database + dashboard interaktif, SaaS), **Odoo** (implementasi paket UMKM + retainer Odoo Care + frontend Next.js premium), **Web & Apps** (paket company profile + AI chat, custom development selektif).
- Konteks lengkap ada di repo **private** `BIma-Creative-Tech/bct-internal` (clone di samping repo ini: `../bct-internal`): `docs/flight-plan.md` (strategi bisnis 12 bulan) dan `docs/build-plan.md` (rencana development 3 produk). **Baca keduanya sebelum menulis copy atau menambah halaman.** Repo ini public: jangan menyalin isi dokumen internal (target pendapatan, strategi, tautan artifact internal) ke repo ini; komentar kode cukup merujuk `bct-internal/docs/…`.
- Kapasitas dev pemilik hanya 5–10 jam/minggu — jangan tambah kompleksitas yang butuh maintenance (CMS eksternal, backend database, auth). Situs ini statis/ISR.

## Stack

- Next.js (App Router) + TypeScript strict + Tailwind CSS v4 (`@tailwindcss/postcss`).
- Konten = file TS/MDX di `content/` — TIDAK ada CMS. Copy per halaman di `content/copy/` (bertipe, diimpor lewat `@/content/copy`). Data produk & harga di `content/site.ts` adalah **satu-satunya sumber kebenaran** untuk nama paket, harga, dan CTA; komponen tidak boleh hardcode angka harga.
- Runtime: **Node 24** (`engines` `>=24 <25`), semua dependency di-pin versi persis (tanpa `^`/`~`, `.npmrc` `save-exact`). Referensi platform: `web-starter` (ADR 2026-09-26).
- Deploy: **self-host di VPS di belakang Traefik** (BUKAN Vercel) — image `ghcr.io/bima-creative-tech/bct-website`, diprovisikan repo infra lewat `infra/scripts/provision-web-client.sh`. Kontrak container: port 3000, `GET /api/health`, uid 1001, rootfs read-only, env `SITE_URL` wajib (URL kanonik; host `staging`/localhost → noindex). CSP ber-nonce per request di `proxy.ts` (Traefik tidak menyetel CSP), HSTS di Traefik. Detail: README §Deploy.
- Analytics Umami, stack UI (Iconsax/Motion/anime.js/21st.dev), dan ikon: `.claude/rules/umami.md`, `.claude/rules/ui.md`.

### Commands

Pakai target `make`: `make setup`, `make lint test` (eslint + typecheck + vitest), `make dev`, `make build` (image), `make up`/`make down`. Node host VPS = 22, proyek butuh 24 → `make` otomatis menjalankan npm di container `node:24.24.0-bookworm-slim` (`--cpus=1`). `.claude/kit.json` membuat hook stop kit menjalankan `make lint test` setelah kode berubah. Perintah container setara tanpa make: README §Menjalankan.

`npm run lint` (eslint, 0 warning) · `npm run typecheck` (next typegen + tsc) · `npm test` (vitest, `tests/unit/`) · `npm run build` — semuanya harus lulus sebelum commit. Guard: `node scripts/check-pii.mjs` (setelah build), `node scripts/check-csp.mjs <url> <path…>` (terhadap server hidup). Hook gitleaks: `git config core.hooksPath .githooks` sekali per clone.

## Aturan per area (dimuat otomatis saat menyentuh path-nya)

- `.claude/rules/ui.md` (`app/`, `components/`): stack UI, ikon, **design system WAJIB** (token warna/font, gradien, gerak & efek).
- `.claude/rules/copy.md` (`content/`): bahasa & suara, tanpa placeholder, tanpa angka harga (`labelHarga`, G-64).
- `.claude/rules/rute-seo.md`: rute hidup hanya dari `content/rute.ts`; aset SEO sudah ada, jangan dibuat ulang.
- `.claude/rules/umami.md`: kontrak Umami runtime.
- `.claude/rules/keamanan.md` (API, `lib/`, header, Docker, CI, dependency): checklist audit keamanan.
- `.claude/rules/devops.md` (Docker, CI, release, env): tanggung jawab devops + aturan versioning.
- Sitemap, status halaman, backlog sprint, dan Definition of Done situs: `docs/ARCHITECTURE.md`.

## Aturan kerja

1. Mobile-first; heading `text-wrap: balance`; body max ±65ch.
2. Tombol WhatsApp (floating + di tiap section CTA) memakai util `waLink(pesan)` dari `content/site.ts` — nomor WA hanya didefinisikan sekali di sana. `waLink(pesan)` tanpa nomor otomatis memunculkan pilihan narahubung (`<PilihKontakWa>`); tautan ke satu orang wajib diberi `data-wa-langsung`.
3. Setiap halaman punya `metadata` Next.js lengkap (title pola `X — Bima Creative Tech`, description, OG).
4. Jangan menambah dependensi tanpa alasan tertulis di PR. Jangan tambah halaman di luar sitemap tanpa diminta.
5. Selesai fitur = `npm run build` hijau + cek visual desktop & mobile (situs hanya bertema gelap, G-67).

## Tim agent & orkestrasi (WAJIB)

Sesi Claude di repo ini berjalan sebagai agent **`lead`** (`.claude/agents/lead.md`, diaktifkan lewat `.claude/settings.json`). Lead berdiskusi dengan owner, merinci tugas, mendelegasikan, menjaga checklist, dan melapor. Tugas kecil (1–2 file) boleh dikerjakan lead sendiri; tugas lebih besar didelegasikan dengan spec dari skill `kit:delegate`.

| Agent | Tugas | Batas | Model |
|---|---|---|---|
| `lead` (sesi utama) | Diskusi dengan owner, pecah tugas, delegasi, update checklist, nilai DoD, jaga CHANGELOG/checklist/`docs/decisions.md`/README sinkron, lapor | Tidak menandai ✅ | Opus |
| `content-writer` (proyek) | Copy Bahasa Indonesia (`content/`, `docs/`) dengan suara BCT | Tidak sentuh kode komponen | Sonnet |
| `kit:implementer` | Halaman/komponen Next.js + Tailwind sesuai token, dari spec lengkap | Tidak menulis copy, tidak sentuh CI/Docker | Sonnet |
| `kit:critical-engineer` | Docker, workflow CI/CD, release/versioning, env, `/api/lead`, CSP | Perubahannya wajib diperiksa `kit:reviewer` | Opus |
| `kit:reviewer` | Audit keamanan + review diff (API/form/config/deps/Docker/CI), pakai skill `kit:security-baseline` | Read-only + laporan berperingkat | Opus |
| `kit:tester` | Jalankan `make lint test`, tulis/jalankan test, ringkas log | Tidak meloloskan dengan catatan; lead yang menaikkan status ke 🟨 | Sonnet |
| `kit:clerk` | Entri mekanis CHANGELOG/checklist, daftar file, format | Bukan dokumen yang dibaca orang (itu `content-writer`) | Haiku |

## Governance (ditegakkan CI — bukan sekadar konvensi)

- **Papan status: `docs/checklist.md`.** Alur: ⬜ → 🔨 → 🧪 → 🟨 KONFIRMASI-OWNER → ✅. **Hanya owner (Ade) yang menjadikan ✅** — lead berhenti di 🟨 dengan bukti satu baris. Owner mengonfirmasi dengan "konfirmasi <ID>".
- **Setiap perubahan kode** wajib memperbarui `CHANGELOG.md` ([Unreleased], format Keep a Changelog) dan `docs/checklist.md` di commit yang sama — CI merah bila tidak (`scripts/check-governance.mjs`).
- **Commit**: Conventional Commits (feat/fix/chore/docs/ci/sec). **Rilis**: SemVer (minor = fitur halaman baru, patch = perbaikan/konten, major = perombakan besar); tag `vX.Y.Z` (= `package.json` + heading CHANGELOG) → CI build + scan + smoke test → push `ghcr.io/bima-creative-tech/bct-website:X.Y.Z` (main → `:sha-<12>`); tag hanya setelah owner konfirmasi.
- **Keamanan**: baca `SECURITY.md`; CSP ber-nonce di `proxy.ts`/`lib/csp.ts`, header statis di `next.config.ts`, dan pola `/api/lead` (zod + honeypot + rate limit + anggaran kirim + Turnstile opsional) adalah baseline — jangan diturunkan.
- **Keputusan penting** dicatat di `docs/decisions.md` (ADR mini) pada sesi yang sama.
- Gerbang konfirmasi owner: deploy production, perubahan harga/pricing, dependency baru, perubahan CI/Docker, dan hal yang menyentuh data pribadi.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
