import type { SlugProduk } from "../site";
import type { CtaWa } from "./types";

/**
 * String lintas halaman: navigasi, footer, tombol WhatsApp mengambang.
 * Disiapkan untuk W1-02 (Nav + Footer + tombol WA floating) supaya frontend-builder
 * tidak perlu menebak label.
 *
 * Nama perusahaan, lokasi, email, dan nomor WA TIDAK ada di sini — ambil dari `site`
 * di content/site.ts. Label produk di menu diambil dari `produk[].nama` (site.ts);
 * `subLabel` di bawah hanya penjelas satu baris untuk menu dropdown.
 */

export type ItemNav = {
  label: string;
  href: string;
};

export type ItemNavProduk = {
  /** Diturunkan dari `produk[]` di content/site.ts — lihat aturan 6 di ./types.ts. */
  slug: SlugProduk;
  href: string;
  /** Penjelas satu baris di menu; nama produknya diambil dari site.ts. */
  subLabel: string;
};

export type GrupFooter = {
  judul: string;
  item: ItemNav[];
};

export const navProduk: ItemNavProduk[] = [
  {
    slug: "odoo",
    href: "/produk/odoo",
    subLabel: "Implementasi ERP + perawatan",
  },
  {
    slug: "web-apps",
    href: "/produk/web-apps",
    subLabel: "Website & aplikasi custom",
  },
  {
    slug: "bima-insight",
    href: "/produk/bima-insight",
    subLabel: "Tanya data, dapat dashboard",
  },
];

export const navUtama: ItemNav[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Services", href: "/produk/odoo" }, // pemicu dropdown navProduk
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insight", href: "/insight" }, // aktif setelah W2-06; sembunyikan sampai halaman ada
  { label: "Contact", href: "/kontak" },
];

export const navCta: CtaWa = {
  label: "Let's Talk",
  pesan: "Halo BCT, saya ingin bertanya soal layanan Anda.",
};

/** Tombol WhatsApp mengambang (muncul di semua halaman). */
export const waMengambang: CtaWa & { ariaLabel: string } = {
  label: "Chat WhatsApp",
  ariaLabel: "Hubungi BCT lewat WhatsApp",
  pesan: "Halo BCT, saya sedang lihat situs Anda dan ingin bertanya.",
};

export type FooterCopy = {
  ringkas: string;
  grup: GrupFooter[];
  catatanHarga: string;
  labelHakCipta: string;
  /** Kalimat besar di puncak footer; `sorot` harus muncul persis di `judul`. */
  ajakan: { judul: string; sorot: string };
};

export const footer: FooterCopy = {
  /** Satu kalimat di bawah logo. Nama & lokasi perusahaan dari content/site.ts. */
  ringkas:
    "IT Consultant untuk segala jenis bisnis yang ingin beralih ke digital. Kami membantu klien mengoptimalkan bisnisnya: merapikan proses, menghubungkan data, dan membangun sistem yang sesuai kebutuhan, dari website dan aplikasi sampai ERP, dashboard data, dan layanan IT.",
  grup: [
    {
      judul: "Services",
      item: [
        { label: "Dashboard & tanya-data", href: "/produk/bima-insight" },
        { label: "Implementasi Odoo", href: "/produk/odoo" },
        { label: "Website & aplikasi", href: "/produk/web-apps" },
      ],
    },
    {
      judul: "Company",
      item: [
        { label: "About", href: "/tentang" },
        { label: "Work", href: "/work" },
        { label: "Pricing", href: "/pricing" },
        { label: "Contact", href: "/kontak" },
        // G-48 (permintaan owner Q11): halaman /privasi.
        { label: "Kebijakan privasi", href: "/privasi" },
      ],
    },
  ],
  /** Catatan kecil di baris paling bawah. */
  catatanHarga: "Harga dibahas langsung dengan Anda dan dikunci di penawaran tertulis.",
  /** Komponen menyusun: © {tahun} {site.name}. Jangan hardcode nama di sini. */
  labelHakCipta: "Hak cipta",
  ajakan: { judul: "Mari tumbuh lebih terukur bersama.", sorot: "bersama." },
  // [TANYA-OWNER] Untuk footer, belum ada di docs:
  // 1. Nomor legalitas PT (NIB/NPWP) — perlu tayang atau tidak?
  // 2. Kebijakan privasi sudah ada (/privasi, G-48). Syarat Layanan — perlu atau tidak?
  // 3. Akun media sosial resmi BCT yang boleh ditautkan.
};

/** Jendela pilihan narahubung yang muncul dari semua tombol WhatsApp umum (G-62). */
export type PilihKontakCopy = { judul: string; teks: string; tutup: string };

export const pilihKontak: PilihKontakCopy = {
  judul: "Mau bicara dengan siapa?",
  teks: "Pilih salah satu, percakapannya langsung terbuka di WhatsApp.",
  tutup: "Tutup pilihan kontak",
};
