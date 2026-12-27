import type { PembandingCopy } from "./types";

/**
 * Blok pembanding BCTOne vs Implementasi Odoo.
 * Tayang di halaman /produk/bctone dan /produk/odoo.
 * Sumber fakta: tabel "Beda dengan jasa Implementasi Odoo" di spec PR2c.
 * Tidak ada angka harga di sini.
 */
export const pembandingBctoneOdoo: PembandingCopy = {
  kepala: {
    eyebrow: "Pilih yang tepat",
    judul: "BCTOne atau Implementasi Odoo?",
    sorot: "Implementasi Odoo?",
    teks: "Keduanya berbasis Odoo, tapi cara memilikinya berbeda: yang satu berlangganan, yang satu proyek sekali bayar.",
  },
  pilihan: [
    {
      judul: "BCTOne",
      ringkas:
        "ERP SaaS berlangganan yang langsung dipakai, dengan hosting, update, dan backup dikelola BCT.",
      butir: [
        "Anda ingin mulai cepat dengan paket industri yang sudah siap, tanpa proyek implementasi panjang.",
        "Anda tidak mau mengurus server, update, dan backup sendiri.",
        "Proses bisnis Anda cukup umum dan bisa mengikuti modul standar.",
        "Anda ingin mencoba dulu lewat trial 3 bulan (paket UMKM dan Bisnis) sebelum memutuskan.",
      ],
      tautan: { label: "Lihat BCTOne", href: "/produk/bctone" },
    },
    {
      judul: "Implementasi Odoo",
      ringkas:
        "Jasa proyek sekali bayar yang disesuaikan dengan proses Anda, dengan sistem yang menjadi milik Anda.",
      butir: [
        "Proses bisnis Anda khusus dan perlu disesuaikan sejak awal.",
        "Anda ingin sistem berjalan di server milik Anda atau yang Anda tunjuk.",
        "Anda lebih suka biaya proyek dengan DP 50% daripada biaya langganan.",
        "Perawatan boleh menyusul lewat Odoo Care, opsional, dan hosting bisa dipindah ke BCT bila perlu.",
      ],
      tautan: { label: "Lihat Implementasi Odoo", href: "/produk/odoo" },
    },
  ],
};
