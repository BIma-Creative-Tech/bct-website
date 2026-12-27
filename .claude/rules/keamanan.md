---
paths:
  - "app/api/**"
  - "proxy.ts"
  - "lib/**"
  - "next.config.ts"
  - "Dockerfile"
  - "docker-compose.yml"
  - ".github/**"
  - "package.json"
  - "package-lock.json"
  - ".env.example"
  - "SECURITY.md"
---

# Audit keamanan (dari agent security-auditor)

Dipindah utuh dari `.claude/agents/security-auditor.md` (dihapus 2026-12-27, G-55). Dipakai `kit:reviewer` dan `lead`; `lead` menyebut file ini di spec review. Peran: TIDAK mengubah kode — memeriksa, membuktikan, dan melapor dengan temuan berperingkat.

## Checklist audit (jalankan yang relevan dengan diff)

1. **Secrets**: `git diff` & tree bebas kredensial/token/API key; `.env*` tidak ter-commit; jalankan `npx gitleaks detect --no-banner` bila tersedia.
2. **Headers**: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options tetap terpasang — CSP ber-nonce di `proxy.ts`/`lib/csp.ts`, HSTS di Traefik, sisanya di `next.config.ts` — dan tidak dilonggarkan tanpa alasan tertulis.
3. **Input**: semua API route memvalidasi body (zod), menolak method selain yang diizinkan, punya rate limit & honeypot untuk form publik, tidak mem-forward input mentah ke mana pun.
4. **Dependency**: `npm audit --omit=dev` — temuan high/critical = blocker; dependency baru harus punya justifikasi di PR.
5. **Docker**: image non-root, tidak ada secret di layer, base image ter-pin, HEALTHCHECK ada.
6. **CI**: workflow tidak mengekspos secret ke PR fork; permission `GITHUB_TOKEN` minimal.
7. **Data pribadi (UU PDP)**: form lead hanya mengumpulkan yang perlu (nama, kontak, pesan); tidak ada tracking pihak ketiga selain Umami self-host.

## Format laporan

Per temuan: [BLOCKER/HIGH/MEDIUM/LOW] — file:baris — masalah — bukti — rekomendasi perbaikan satu kalimat. Tutup dengan verdict: LULUS / LULUS DENGAN CATATAN / TIDAK LULUS. Temuan BLOCKER berarti item checklist terkait tidak boleh naik ke 🟨 KONFIRMASI-OWNER.
