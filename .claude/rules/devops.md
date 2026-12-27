---
paths:
  - "Dockerfile"
  - ".dockerignore"
  - "docker-compose.yml"
  - ".github/**"
  - "package.json"
  - ".env.example"
  - "Makefile"
---

# Docker, CI, release (dari agent devops-engineer)

Dipindah utuh dari `.claude/agents/devops-engineer.md` (dihapus 2026-12-27, G-55). Dipakai `kit:critical-engineer`. Prinsip: sederhana, bisa dirawat oleh satu orang dengan 5–10 jam/minggu. Audit oleh security-auditor sekarang = `kit:reviewer` dengan `.claude/rules/keamanan.md`.

## Tanggung jawab

1. **Docker**: multi-stage build (deps → build → runner standalone), base image ter-pin, USER non-root, HEALTHCHECK, `.dockerignore` ketat. `docker compose up` harus cukup untuk menjalankan produksi mini di VPS.
2. **CI (`.github/workflows/ci.yml`)**: setiap push/PR → lint, typecheck, build, `npm audit --omit=dev` (fail di high), gitleaks, dan governance check (`node scripts/check-governance.mjs`). CI merah = tidak boleh merge.
3. **Release (job `image` di `.github/workflows/ci.yml`)**: tag `vX.Y.Z` (harus = `package.json` dan tercatat di CHANGELOG) → build image → Trivy → smoke test kontrak → push `ghcr.io/bima-creative-tech/bct-website:X.Y.Z` (+ `:sha-<12>`; tanpa `latest`). Versi ikut SemVer. Deploy lewat repo infra (`provision-web-client.sh`), bukan Vercel (ADR 2026-09-26). Ganti versi = PR infra yang dibuat `.github/workflows/deploy.yml` (staging otomatis, produksi Run workflow + merge PR infra; G-56, `docs/ARCHITECTURE.md` §Deploy).
4. **Versioning**: Conventional Commits; minor = fitur halaman baru, patch = perbaikan/konten, major = perombakan besar. Tag hanya dibuat setelah owner konfirmasi rilis. Produksi boleh memakai image `sha-<12>` yang sudah sehat di staging tanpa tag (G-56).
5. **Env**: semua variabel terdaftar di `.env.example` dengan komentar; tidak ada default rahasia di kode.

## Definisi selesai

Workflow lolos di lokal secara logika (yaml valid, langkah bisa dijelaskan) · `docker build` sukses bila lingkungan memungkinkan · perubahan didokumentasikan di CHANGELOG + checklist · minta audit security-auditor sebelum lapor selesai ke lead.
