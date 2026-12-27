import type { IconName } from "@/components/icon-names";
import type { SlugProduk } from "../site";
import type { SlugProyek } from "./studi-kasus";
import type { BlokCta, CtaTautan, CtaWa, HeroCopy, KepalaSection, Langkah, MetaCopy } from "./types";

/**
 * Copy Beranda (G-67). Susunan section mengikuti gch.co.id; isinya dari company profile BCT
 * dan content/site.ts. Angka dari `statistik[]`, harga dari `produk[]`, proyek dari
 * content/copy/studi-kasus.ts, klien dari `klien` di content/site.ts.
 */

/**
 * Kartu layanan. `produk` = layanan punya halaman produk + harga; `wa` = belum punya halaman,
 * kartunya membuka WhatsApp. Tepat salah satu.
 */
export type LayananBeranda = { nama: string; teks: string; aksi: string } & (
  | { produk: SlugProduk; wa?: never }
  | { produk?: never; wa: CtaWa["pesan"] }
);

export type BerandaCopy = {
  meta: MetaCopy;
  hero: Omit<HeroCopy, "sekunder"> & { sekunder: CtaTautan };
  angka: { kepala: KepalaSection; tautan: CtaTautan };
  layanan: { kepala: KepalaSection; item: LayananBeranda[] };
  /** Tiga proyek pilihan, dirujuk lewat slug. */
  proyek: { kepala: KepalaSection; tautan: CtaTautan; pilihan: [SlugProyek, SlugProyek, SlugProyek] };
  unggulan: {
    kepala: KepalaSection;
    langkah: Langkah[];
    /** Modul yang mengorbit logo BCT; `jeda` = label sakelar penghenti gerak. */
    ilustrasi: { simpul: { nama: string; ikon: IconName }[]; keterangan: string; jeda: string };
    tautan: CtaTautan;
  };
  /** `ajakan` = kotak terakhir di grid logo, membuka WhatsApp. */
  klien: { kepala: KepalaSection; ajakan: CtaWa };
  penutup: BlokCta;
};

export const beranda: BerandaCopy = {
  meta: {
    title: "IT Consultant: ERP Odoo & pengembangan sistem",
    description:
      "BCT adalah IT Consultant untuk implementasi ERP Odoo, pengembangan sistem, dan layanan IT. Scope disepakati di awal dan ditulis di penawaran.",
  },

  hero: {
    eyebrow: "IT Consultant",
    judul: "Kami bantu bisnis Anda berjalan lebih tertata.",
    sorot: "lebih tertata.",
    teks: "Dari implementasi ERP Odoo, pengembangan sistem, sampai layanan IT. Scope dan harga kita sepakati di awal, tertulis.",
    primer: {
      label: "Let's Talk",
      pesan: "Halo BCT, saya ingin konsultasi kebutuhan sistem bisnis saya.",
    },
    sekunder: { label: "Lihat Services", href: "#services" },
  },

  angka: {
    kepala: {
      eyebrow: "BCT in numbers",
      judul: "Hasil kerja kami sejauh ini.",
      sorot: "sejauh ini.",
      teks: "Kami menangani instansi pemerintah, perusahaan, sampai UMKM. Setiap proyek dimulai dari memahami tujuan dan kendala bisnisnya, baru menentukan sistemnya.",
    },
    tautan: { label: "Kenalan dengan BCT", href: "/tentang" },
  },

  layanan: {
    kepala: {
      eyebrow: "Our services",
      judul: "Apa yang bisa BCT kerjakan?",
      sorot: "kerjakan?",
      teks: "BCTOne untuk yang ingin langsung pakai, plus empat layanan dari ERP sampai dashboard data. Pilih satu untuk melihat detailnya.",
    },
    item: [
      {
        produk: "odoo",
        nama: "ERP Implementation on Odoo",
        teks: "Penjualan, pembelian, stok, dan akuntansi dalam satu sistem Odoo, disesuaikan dengan proses bisnis Anda.",
        aksi: "Lihat detail",
      },
      {
        produk: "web-apps",
        nama: "System Development",
        teks: "Website, aplikasi web, dan aplikasi mobile yang dibangun mengikuti kebutuhan bisnis Anda.",
        aksi: "Lihat detail",
      },
      {
        // Cakupan dikonfirmasi owner 2026-12-27.
        wa: "Halo BCT, saya ingin diskusi kebutuhan layanan IT di tempat saya.",
        nama: "Comprehensive IT Services",
        teks: "Konsultasi, pemeliharaan, dan pengembangan lanjutan. Kami mendampingi Anda sebagai mitra jangka panjang.",
        aksi: "Diskusi via WhatsApp",
      },
      {
        produk: "bct-insight",
        nama: "BCT Insight",
        teks: "Tanya data bisnis dalam Bahasa Indonesia, jawabannya langsung jadi dashboard interaktif.",
        aksi: "Lihat detail",
      },
    ],
  },

  proyek: {
    kepala: {
      eyebrow: "Selected work",
      judul: "Beberapa hasil kerja kami.",
      sorot: "hasil kerja",
    },
    tautan: { label: "Lihat semua Work", href: "/work" },
    pilihan: ["komdigi-e-licensing", "museum-cagar-budaya", "kem-chicks"],
  },

  unggulan: {
    kepala: {
      eyebrow: "BCT System - All in One",
      judul: "Satu sistem, seluruh operasional.",
      sorot: "seluruh operasional.",
      teks: "Sebagai IT Consultant, kami mulai dari memahami cara bisnis Anda berjalan, lalu merancang, membangun, dan menghubungkan sistem yang dibutuhkan. Dari konsultasi sampai perawatan, ditangani tim yang sama.",
    },
    langkah: [
      {
        nomor: "01",
        judul: "Konsultasi dan pemetaan proses",
        teks: "Kami pelajari alur kerja dan kendala yang ada sekarang, lalu menyarankan apa yang perlu didigitalkan lebih dulu.",
      },
      {
        nomor: "02",
        judul: "Sistem dibangun dan dihubungkan",
        teks: "Website, penjualan, stok, pembelian, dan akuntansi saling terhubung, sehingga data cukup dicatat sekali.",
      },
      {
        nomor: "03",
        judul: "Pendampingan setelah berjalan",
        teks: "Tim Anda dilatih, sistemnya dirawat, dan pengembangan berikutnya mengikuti kebutuhan bisnis.",
      },
    ],
    ilustrasi: {
      simpul: [
        { nama: "Website", ikon: "global" },
        { nama: "Penjualan", ikon: "shop" },
        { nama: "Stok", ikon: "box" },
        { nama: "Pembelian", ikon: "shopping-cart" },
        { nama: "Akuntansi", ikon: "calculator" },
      ],
      keterangan: "Ilustrasi: website dan operasional bisnis saling terhubung dalam satu sistem BCT",
      jeda: "Jeda gerakan",
    },
    tautan: { label: "Lihat Services", href: "#services" },
  },

  klien: {
    kepala: {
      eyebrow: "Clients",
      judul: "Klien yang pernah bekerja sama dengan kami.",
      sorot: "bekerja sama",
      teks: "Instansi pemerintah dan perusahaan dari berbagai industri yang sudah kami dampingi.",
    },
    ajakan: {
      label: "Berikutnya, bisnis Anda?",
      pesan: "Halo BCT, saya ingin diskusi proyek untuk bisnis saya.",
    },
  },

  penutup: {
    eyebrow: "Let's talk",
    judul: "Punya kebutuhan sistem? Ceritakan ke kami.",
    sorot: "Ceritakan ke kami.",
    teks: "Tidak perlu brief lengkap. Ceritakan proses yang paling sering bikin repot, lalu kita bahas langkah awalnya di WhatsApp.",
    primer: {
      label: "Let's Talk",
      pesan: "Halo BCT, ada proses di bisnis saya yang ingin saya perbaiki. Bisa diskusi sebentar?",
    },
    sekunder: { label: "Lihat Work", href: "/work" },
  },
};
