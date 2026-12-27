/**
 * Barrel copy situs BCT — impor dari sini: `import { beranda } from "@/content/copy";`
 *
 * Isi folder ini HANYA teks. Data harga, nama paket, nomor WhatsApp, dan email tetap
 * berada di `content/site.ts` dan tidak boleh diduplikasi di sini.
 * Baca `content/copy/types.ts` untuk aturan render lengkap.
 */

import type { ProdukCopy } from "./types";
import { bctInsight } from "./bct-insight";
import { bctone } from "./bctone";
import { odoo } from "./odoo";
import { webApps } from "./web-apps";

export type {
  BctoneSorotCopy,
  BlokCta,
  CtaTautan,
  CtaWa,
  Faq,
  HeroCopy,
  KepalaSection,
  Langkah,
  MetaCopy,
  PembandingCopy,
  Poin,
  ProdukCopy,
  SectionTambahan,
  UntukSiapa,
} from "./types";

export { beranda } from "./beranda";
export type { BerandaCopy, LayananBeranda } from "./beranda";

export { bctInsight, bctone, odoo, webApps };
export { bctoneSorot } from "./bctone";
export { pembandingBctoneOdoo } from "./pembanding";

export { pricing } from "./pricing";
export type { PricingCopy } from "./pricing";

export { tentang } from "./tentang";
export type { TentangCopy } from "./tentang";

export { proyek, studiKasus } from "./studi-kasus";
export type { Proyek, SlugProyek, StudiKasusCopy } from "./studi-kasus";

export { kontak } from "./kontak";
export type { FormKontakCopy, JalurKontak, KontakCopy, OpsiProduk } from "./kontak";

export { privasi } from "./privasi";
export type { BagianPrivasi, PrivasiCopy } from "./privasi";

export { footer, navCta, navProduk, navUtama, pilihKontak, waMengambang } from "./umum";
export type { FooterCopy, GrupFooter, ItemNav, ItemNavProduk, PilihKontakCopy } from "./umum";

export { tidakDitemukan } from "./tidak-ditemukan";
export type { TidakDitemukanCopy } from "./tidak-ditemukan";

/**
 * Peta copy produk per slug. Slug-nya sama dengan `produk[].slug` di content/site.ts.
 *
 * BUKAN untuk rute dinamis: ADR 2026-08-24 (`docs/decisions.md`) memutuskan rute produk
 * dibuat sebagai tiga berkas literal — `app/produk/bct-insight/page.tsx`,
 * `app/produk/odoo/page.tsx`, `app/produk/web-apps/page.tsx` — yang mengimpor
 * `bctInsight` / `odoo` / `webApps` langsung. Rute `/produk/[slug]` tidak pernah dibuat
 * dan tidak akan dibuat.
 *
 * STATUS: nol pemakai runtime (dipertahankan, bukan terlupakan). Peta ini baru berguna
 * bila kelak ada halaman yang harus memilih copy produk dari slug yang tidak diketahui
 * saat menulis kode — misalnya daftar/pembanding produk, pencarian, atau tautan produk
 * yang datang dari data. Selama tiga rute literal itu bertahan, konsumennya memang tidak ada.
 *
 * TAPI IA PUNYA TUGAS SAAT KOMPILASI, dan sejak W2-10 butir (b) tugas itu nyata:
 * `ProdukCopy["slug"]` kini = `SlugProduk`, yang DITURUNKAN dari `produk[]` di
 * `content/site.ts` (`as const`), bukan union tulis tangan seperti sebelumnya. Akibatnya
 * `Record<...>` di bawah wajib total terhadap isi `produk[]`: menambahkan produk keempat
 * di content/site.ts tanpa menulis copy-nya membuat `tsc` dan `next build` GAGAL dengan
 * TS2741 yang menyebut slug-nya. Sebelum perbaikan itu, skenario yang sama lolos (tsc &
 * build exit 0) dan produk tanpa copy diam-diam terender ke beranda serta /pricing —
 * diukur qa-reviewer 2026-08-26. Jangan hapus ekspor ini tanpa mengganti jaringnya.
 */
export const produkCopy: Record<ProdukCopy["slug"], ProdukCopy> = {
  bctone,
  "bct-insight": bctInsight,
  odoo,
  "web-apps": webApps,
};
