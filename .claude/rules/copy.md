---
paths:
  - "content/**"
  - "components/sections/**"
  - "app/**/page.tsx"
---

# Bahasa dan suara copy

Dipindah utuh dari CLAUDE.md (2026-12-27). Berlaku saat menyentuh `content/`.

## Bahasa & suara

- Seluruh situs **Bahasa Indonesia** (EN menyusul, jangan siapkan i18n sekarang).
- Suara: jujur, konkret, teknis-tapi-bisnis. Tanpa jargon marketing kosong ("solusi terdepan", "one stop solution" — DILARANG). Sebut angka dan bukti (10 tahun IT, case study KOMDIGI).
- **Tidak pernah lorem ipsum / placeholder.** Kalau konten belum ada, ambil dari `docs/`, atau tandai TODO di kode + daftar di PR description.
- Angka harga TIDAK ditampilkan (keputusan owner 2026-12-27, G-64). Setiap produk/jasa memakai `labelHarga` dari `content/site.ts`: "Ask Us for Best Price Without Compromising Service Quality".
