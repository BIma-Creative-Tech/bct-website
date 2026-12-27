import type { KunciKlien } from "../site";
import type { BlokCta, HeroCopy, KepalaSection, MetaCopy } from "./types";

/**
 * Copy /work (menu "Work", W2-03/G-67).
 *
 * Sumber fakta: company profile BCT, slide "Our Client" (delapan proyek), ditambah penjelasan owner untuk
 * Kem Chicks, DRMS, dan Java Stunt (profil usahanya dari javastunt.com). Tampilnya nama dan
 * logo klien disetujui owner 2026-12-27. Yang TIDAK ada di sumber (hasil terukur, tantangan,
 * testimoni, peran per orang) tidak ditulis di sini dan tidak boleh dikarang.
 */
export type Proyek = {
  slug: string;
  /** Kunci ke `klien` di content/site.ts (logo). Kosong = proyek lintas klien tanpa logo. */
  klien?: KunciKlien;
  /** Label kecil di atas judul: layanan + nama klien. */
  label: string;
  judul: string;
  sorot?: string;
  ringkas: string;
  periode?: string;
  jenis: string;
};

export type StudiKasusCopy = {
  meta: MetaCopy;
  hero: HeroCopy;
  daftar: KepalaSection;
  penutup: BlokCta;
};

export const proyek = [
  {
    slug: "komdigi-e-licensing",
    klien: "komdigi",
    label: "System development · KOMDIGI",
    judul: "Perizinan telekomunikasi secara elektronik.",
    sorot: "secara elektronik.",
    ringkas:
      "Membangun dari awal aplikasi e-Telekomunikasi (e-telekomunikasi.komdigi.go.id), sistem perizinan elektronik Kementerian Komunikasi dan Digital.",
    periode: "2023–sekarang",
    jenis: "Pengembangan dari awal",
  },
  {
    slug: "komdigi-pemeliharaan",
    klien: "komdigi",
    label: "IT services · KOMDIGI",
    judul: "Menjaga layanan e-Telekomunikasi tetap berjalan.",
    sorot: "tetap berjalan.",
    ringkas: "Pemeliharaan aplikasi perizinan elektronik e-Telekomunikasi setelah digunakan.",
    periode: "2023–sekarang",
    jenis: "Pemeliharaan",
  },
  {
    slug: "komdigi-panel",
    klien: "komdigi",
    label: "System development · KOMDIGI",
    judul: "Panel pengelola untuk e-Licensing.",
    sorot: "e-Licensing.",
    ringkas: "Pengembangan panel yang mendampingi sistem e-Licensing KOMDIGI.",
    periode: "2024–sekarang",
    jenis: "Pengembangan panel",
  },
  {
    slug: "museum-cagar-budaya",
    klien: "museum-cagar-budaya",
    label: "Website · Museum dan Cagar Budaya",
    judul: "Website untuk Museum dan Cagar Budaya.",
    sorot: "Museum dan Cagar Budaya.",
    ringkas: "Implementasi website untuk Museum dan Cagar Budaya.",
    periode: "2025",
    jenis: "Implementasi website",
  },
  {
    slug: "sps-odoo",
    klien: "sps",
    label: "ERP Odoo · SPS",
    judul: "Konsultasi implementasi Odoo di SPS.",
    sorot: "di SPS.",
    ringkas: "Layanan konsultasi untuk implementasi Odoo di PT Satria Pakarti Sukses.",
    periode: "Feb 2025",
    jenis: "Konsultasi Odoo",
  },
  {
    slug: "pit-elektronik-odoo",
    klien: "pit-elektronik",
    label: "ERP Odoo · PIT Elektronik",
    judul: "Konsultasi implementasi Odoo di PIT Elektronik.",
    sorot: "di PIT Elektronik.",
    ringkas: "Layanan konsultasi untuk implementasi Odoo di PIT Elektronik.",
    periode: "Feb 2025",
    jenis: "Konsultasi Odoo",
  },
  {
    // Jenis pekerjaan dijelaskan owner 2026-12-27 (company profile hanya menulis "implementation").
    slug: "kem-chicks",
    klien: "kem-chicks",
    label: "System development · Kem Chicks",
    judul: "Pesan barang supermarket langsung dari layar.",
    sorot: "langsung dari layar.",
    ringkas:
      "Website pemesanan mandiri untuk Kem Chicks Specialties. Pelanggan memilih dan memesan barang supermarket sendiri lewat layar, seperti kios pesan di restoran cepat saji.",
    periode: "2025",
    jenis: "Website pemesanan mandiri",
  },
  {
    slug: "drms-rr-teams",
    klien: "drms",
    label: "System development · DRMS",
    judul: "RR Teams, kas dan kemajuan proyek konstruksi.",
    sorot: "proyek konstruksi.",
    ringkas:
      "Aplikasi pengelolaan kas dan kemajuan proyek untuk bisnis konstruksi. Alurnya dari permohonan dana, persetujuan pemilik, transfer, unggah faktur, sampai laporan proyek (LPJ) dan verifikasi. Dilengkapi absensi berbasis lokasi, tonggak proyek berbobot, laporan harian, serta arus kas masuk dan keluar.",
    jenis: "Aplikasi web dan Android",
  },
  {
    slug: "java-stunt",
    klien: "java-stunt",
    label: "Company profile · Java Stunt Indonesia",
    judul: "Company profile stuntman terkemuka di Indonesia.",
    sorot: "terkemuka di Indonesia.",
    ringkas:
      "Website company profile Java Stunt Indonesia (javastunt.com), tim stunt untuk film, iklan, televisi, dan pertunjukan langsung. Memuat layanan stunt, penyewaan peralatan, pelatihan, portofolio, dan blog, dengan pemesanan lewat WhatsApp.",
    jenis: "Website company profile",
  },
  {
    slug: "odoo-umkm",
    label: "ERP Odoo · UMKM",
    judul: "Odoo untuk usaha skala UMKM.",
    sorot: "skala UMKM.",
    ringkas: "Implementasi Odoo untuk barbershop, toko kebutuhan harian, apotek, dan usaha sejenis.",
    jenis: "Implementasi Odoo",
  },
] as const satisfies readonly Proyek[];

/** Diturunkan dari `proyek` di atas: beranda yang merujuk slug salah = build gagal. */
export type SlugProyek = (typeof proyek)[number]["slug"];

export const studiKasus: StudiKasusCopy = {
  meta: {
    title: "Work",
    description:
      "Proyek BCT: perizinan elektronik e-Telekomunikasi KOMDIGI, aplikasi RR Teams, website Museum dan Cagar Budaya, serta implementasi Odoo.",
  },

  hero: {
    remah: "Work",
    foto: { src: "/hero/gedung.jpg", posisi: "50% 40%" },
    eyebrow: "Work",
    judul: "Dari instansi pemerintah sampai UMKM.",
    sorot: "sampai UMKM.",
    teks: "Pekerjaan yang sudah dan sedang kami tangani: pengembangan sistem, implementasi Odoo, dan pemeliharaan aplikasi.",
    primer: {
      label: "Let's Talk",
      pesan: "Halo BCT, saya sudah lihat halaman Work dan ingin diskusi proyek saya.",
    },
    sekunder: { label: "Lihat Pricing", href: "/pricing" },
  },

  daftar: {
    eyebrow: "All projects",
    judul: "Yang pernah kami kerjakan.",
    sorot: "kami kerjakan.",
  },

  penutup: {
    eyebrow: "Let's talk",
    judul: "Kebutuhan Anda mirip salah satunya?",
    sorot: "salah satunya?",
    teks: "Ceritakan prosesnya, kami sampaikan apakah itu wilayah yang bisa kami kerjakan.",
    primer: {
      label: "Let's Talk",
      pesan: "Halo BCT, saya ingin cerita soal proses di bisnis saya yang perlu dibenahi.",
    },
    sekunder: { label: "Kenalan dengan BCT", href: "/tentang" },
  },
};
