---
paths:
  - "lib/umami.ts"
  - "lib/csp.ts"
  - "lib/env.ts"
  - "proxy.ts"
  - "app/layout.tsx"
  - "app/privasi/**"
  - "content/copy/privasi.ts"
  - ".env.example"
  - "Dockerfile"
  - "tests/unit/env-umami.test.ts"
  - "tests/unit/umami-layout.test.ts"
---

# Analytics Umami

Dipindah utuh dari CLAUDE.md (2026-12-27).

- Analytics: Umami self-host, env **runtime** `UMAMI_SCRIPT_URL` + `UMAMI_WEBSITE_ID` (berpasangan; kontrak infra plan 11 disetujui GATE 1 2026-09-27, terpusat di `lib/umami.ts` — jangan ditulis ulang di tempat lain). Aktif → `<script defer nonce>` server-rendered di root layout + origin skrip di CSP `script-src`/`connect-src` (G-47); opsi `data-exclude-search`/`data-do-not-track` = konstanta `OPSI_PRIVASI_UMAMI` (disetujui GATE 1 Q4; `/privasi` menjanjikannya — ubah bersamaan). Jangan pakai `NEXT_PUBLIC_*` untuk nilai per-lingkungan, jangan pakai Google Analytics.
