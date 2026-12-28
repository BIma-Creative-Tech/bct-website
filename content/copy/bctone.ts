import type { BctoneSorotCopy, ProdukCopy } from "./types";
import { pembandingBctoneOdoo } from "./pembanding";

/**
 * Copy halaman /produk/bctone dan teks BCTOne di luar halamannya (kartu beranda, tabel tier).
 *
 * Harga TIDAK ditulis (G-64): selalu "Konsultasikan dengan kami". Daftar 11 industri dan
 * isi tiap tier dirender dari content/site.ts.
 * Sumber fakta: spec PR2c (BCTOne = ERP SaaS berbasis Odoo Community, database per klien,
 * subdomain erp.bimacreative.tech, trial 3 bulan UMKM dan Bisnis, BCT Insight, BCT Agent
 * sedang dikembangkan).
 *
 * Jawaban owner 2026-12-28 (G-72): ekspor data = handover saat berhenti berlangganan, diatur di
 * perjanjian kerja sama; setup ±2 minggu sejak data awal siap; SLA hanya Enterprise (Critical 4 jam
 * 24/7, High 24 jam, Medium 2 hari kerja, Low 3 hari kerja; jam kerja Senin–Jumat 09.00–17.00 WIB).
 *
 * [TANYA-OWNER] Belum ada fakta, sengaja TIDAK ditulis: jumlah klien BCTOne, target uptime.
 */

export const bctone: ProdukCopy = {
  slug: "bctone",

  meta: {
    title: "BCTOne: ERP SaaS berbasis Odoo",
    description:
      "BCTOne adalah ERP SaaS berbasis Odoo dengan 11 paket industri, akuntansi Indonesia, dan hosting dikelola BCT. Trial 3 bulan untuk UMKM dan Bisnis.",
  },

  hero: {
    remah: "BCTOne",
    foto: { src: "/hero/lobi.jpg", posisi: "60% 50%" },
    eyebrow: "Produk · ERP SaaS",
    judul: "ERP siap pakai, tanpa proyek panjang.",
    sorot: "siap pakai",
    teks: "BCTOne adalah ERP berbasis Odoo yang Anda pakai lewat langganan. Pilih paket industri, kami siapkan database dan alamat ERP sendiri, lalu hosting, update, dan backup kami yang kelola.",
    primer: {
      label: "Minta demo BCTOne",
      pesan: "Halo BCT, saya ingin lihat demo BCTOne untuk bisnis saya.",
    },
    sekunder: {
      label: "Lihat paket",
      href: "/pricing",
    },
  },

  masalah: {
    kepala: {
      eyebrow: "Masalah",
      judul: "Ingin ERP, tapi tidak ingin proyek besar.",
      teks: "Empat hal yang sering membuat bisnis menunda ERP, dan cara BCTOne menjawabnya.",
    },
    poin: [
      {
        judul: "Takut proyek berbulan-bulan",
        teks: "Paket industri sudah memasang modul yang relevan untuk bisnis Anda, jadi Anda tidak mulai dari layar kosong.",
      },
      {
        judul: "Tidak ada yang mengurus server",
        teks: "Hosting, update, dan backup dikelola BCT. Tim Anda cukup login dan bekerja.",
      },
      {
        judul: "Data tercampur dengan pengguna lain",
        teks: "Setiap klien mendapat database sendiri, terpisah dari klien lain, dengan alamat ERP sendiri.",
      },
      {
        judul: "Pembukuan tidak sesuai aturan Indonesia",
        teks: "Chart of account Indonesia, PPN, dan PPh Final sudah tersedia sejak hari pertama, bersama laporan keuangan.",
      },
    ],
  },

  caraKerja: {
    kepala: {
      eyebrow: "Cara mulai",
      judul: "Dari demo sampai dipakai tim Anda.",
      teks: "Lima langkah dari demo sampai tim Anda bekerja di sistem.",
    },
    langkah: [
      {
        nomor: "01",
        judul: "Demo singkat",
        teks: "Kami tunjukkan BCTOne dengan contoh yang dekat dengan bisnis Anda, supaya Anda bisa menilai sendiri apakah cocok.",
      },
      {
        nomor: "02",
        judul: "Pilih paket industri dan tier",
        teks: "Anda memilih paket industri yang sesuai, lalu tier UMKM, Bisnis, atau Enterprise sesuai kebutuhan.",
      },
      {
        nomor: "03",
        judul: "Database bersih dibuat",
        teks: "Kami membuat database baru untuk Anda dengan alamat ERP sendiri. Akun pengguna diaktifkan lewat email.",
      },
      {
        nomor: "04",
        judul: "Impor data dan pelatihan",
        teks: "Master data (pelanggan, pemasok, produk, dan saldo awal) diimpor, lalu tim Anda dilatih memakai sistemnya.",
      },
      {
        nomor: "05",
        judul: "Berjalan, dirawat BCT",
        teks: "Tim Anda bekerja di BCTOne sehari-hari. Hosting, update, dan backup tetap kami urus.",
      },
    ],
  },

  industri: {
    kepala: {
      eyebrow: "Paket industri",
      judul: "11 industri siap pakai, modulnya sudah terpasang.",
      teks: "Setiap paket memasang modul yang relevan, misalnya kasir untuk retail dan F&B, perbaikan untuk bengkel, atau gudang dan barcode untuk logistik.",
    },
  },

  tambahan: [
    {
      id: "keuangan",
      kepala: {
        eyebrow: "Keuangan",
        judul: "Pembukuan Indonesia sudah ada di dalamnya.",
        teks: "Fitur keuangan di bawah tersedia di BCTOne. Cakupan per tier bisa dilihat di tabel paket.",
      },
      poin: [
        {
          judul: "Akuntansi dan pajak Indonesia",
          teks: "Chart of account Indonesia, PPN, dan PPh Final disiapkan sejak awal.",
        },
        {
          judul: "Laporan dan rekonsiliasi bank",
          teks: "Laporan keuangan dan rekonsiliasi bank membantu tutup buku lebih cepat.",
        },
        {
          judul: "Anggaran dan piutang",
          teks: "Anggaran (budget) untuk mengawasi pengeluaran, dan penagihan piutang untuk menagih pelanggan tepat waktu.",
        },
        {
          judul: "Payroll sebagai add-on",
          teks: "Payroll tersedia sebagai add-on bila Anda membutuhkannya.",
        },
      ],
    },
  ],

  untukSiapa: {
    kepala: {
      eyebrow: "Untuk siapa",
      judul: "BCTOne paling cocok untuk bisnis yang ingin cepat mulai.",
    },
    labelCocok: "Cocok kalau",
    cocok: [
      "Bisnis Anda ada di salah satu dari 11 industri yang tersedia.",
      "Anda ingin langsung memakai ERP tanpa mengurus server sendiri.",
      "Anda lebih nyaman dengan langganan daripada biaya proyek besar di depan.",
      "Proses Anda cukup umum untuk industrinya dan bisa mengikuti modul standar.",
    ],
    labelBelumCocok: "Belum cocok kalau",
    belumCocok: [
      "Proses bisnis Anda sangat khusus dan butuh penyesuaian dari awal. Lihat Implementasi Odoo.",
      "Anda ingin sistem berjalan di server milik sendiri sejak hari pertama. Lihat Implementasi Odoo.",
      "Industri Anda belum ada di 11 paket yang tersedia dan Anda butuh sistem yang dibentuk dari nol.",
    ],
  },

  paket: {
    eyebrow: "Paket",
    judul: "Tiga tier, dengan trial 3 bulan untuk UMKM dan Bisnis.",
    teks: "Harga tidak kami tampilkan. Konsultasikan dengan kami, dan kami jelaskan tier yang paling pas untuk bisnis Anda.",
  },

  pembanding: pembandingBctoneOdoo,

  faq: {
    kepala: {
      eyebrow: "Pertanyaan",
      judul: "Pertanyaan seputar BCTOne.",
    },
    item: [
      {
        tanya: "Apa bedanya BCTOne dengan Implementasi Odoo?",
        jawab: "BCTOne adalah langganan ERP yang dikelola BCT. Implementasi Odoo adalah proyek sekali bayar (DP 50%) yang disesuaikan dengan proses khusus Anda, dan sistemnya menjadi milik Anda. Pada implementasi, yang berlangganan hanya perawatannya lewat Odoo Care, itu pun opsional.",
      },
      {
        tanya: "Apakah data saya terpisah dari klien lain?",
        jawab: "Ya. Setiap klien mendapat database sendiri dan alamat ERP sendiri di subdomain erp.bimacreative.tech.",
      },
      {
        tanya: "Bagaimana trial 3 bulan berjalan?",
        // Jawaban owner 2026-12-28 (G-71): setelah trial lanjut berlangganan, data tetap aman.
        jawab: "Trial 3 bulan tersedia untuk tier UMKM dan Bisnis. Untuk memulainya, hubungi kami lewat WhatsApp. Setelah trial selesai, Anda tinggal lanjut berlangganan dan semua data yang sudah tercatat selama trial tetap aman.",
      },
      {
        tanya: "Apa itu BCT Insight di dalam paket?",
        jawab: "BCT Insight adalah dashboard tempat Anda bertanya tentang data bisnis Anda. Tier UMKM mendapat versi Standard, tier Bisnis dan Enterprise mendapat versi Kustom.",
      },
      {
        tanya: "Apakah ada fitur AI di BCTOne?",
        jawab: "BCT Agent, AI agent di dalam BCTOne, sedang dikembangkan. Kami belum menjanjikan fitur tertentu sampai siap dirilis.",
      },
      {
        tanya: "Berapa lama sampai BCTOne siap dipakai?",
        jawab: "Sekitar 2 minggu sejak data awal Anda siap (pelanggan, pemasok, produk, dan saldo awal). Makin cepat data itu lengkap, makin cepat tim Anda bisa mulai.",
      },
      {
        tanya: "Bagaimana kalau kami berhenti berlangganan?",
        jawab: "Data Anda tetap milik Anda. Saat berhenti berlangganan, data kami serahkan lewat proses handover (ekspor data), dan ketentuannya ditulis di perjanjian kerja sama sejak awal berlangganan.",
      },
      {
        tanya: "Berapa SLA penanganan masalah?",
        jawab: "Untuk tier Enterprise: Critical (sistem tidak bisa dipakai) ditangani maksimal 4 jam, 24/7. High maksimal 24 jam, Medium 2 hari kerja, dan Low 3 hari kerja, dengan jam kerja Senin sampai Jumat pukul 09.00 sampai 17.00 WIB. Rincian dan pengecualiannya ditulis di perjanjian kerja sama. Tier UMKM dan Bisnis mendapat support di jam kerja.",
      },
    ],
  },

  penutup: {
    eyebrow: "Langkah berikutnya",
    judul: "Lihat BCTOne dengan data bisnis Anda.",
    sorot: "BCTOne",
    teks: "Ceritakan industri dan cara kerja tim Anda hari ini. Kami tunjukkan paket yang paling dekat, dalam demo singkat.",
    primer: {
      label: "Jadwalkan demo via WhatsApp",
      pesan: "Halo BCT, saya tertarik dengan BCTOne. Bisa dijadwalkan demo singkat?",
    },
    sekunder: {
      label: "Lihat Work",
      href: "/work",
    },
  },
};

export const bctoneSorot: BctoneSorotCopy = {
  beranda: {
    label: "SaaS · Berbasis Odoo",
    judul: "BCTOne",
    teks: "ERP berlangganan dengan paket untuk 11 industri. Hosting, update, dan backup kami yang kelola, jadi tim Anda bisa langsung bekerja.",
    aksi: "Lihat BCTOne",
    catatan: "Trial 3 bulan · Konsultasikan dengan kami",
  },
  tier: {
    kepala: {
      eyebrow: "BCTOne",
      judul: "Pilih tier sesuai ukuran bisnis Anda.",
      teks: "UMKM, Bisnis, dan Enterprise berbeda di cakupan fitur. Konsultasikan dengan kami untuk harganya.",
    },
    trial: {
      judul: "Trial 3 bulan untuk paket UMKM dan Bisnis",
      teks: "Coba BCTOne dengan bisnis Anda sendiri sebelum memutuskan berlangganan.",
      cta: {
        label: "Mulai trial via WhatsApp",
        pesan: "Halo BCT, saya ingin mulai trial 3 bulan BCTOne.",
      },
    },
    labelFitur: "Fitur",
    labelKonsultasi: "Konsultasikan dengan kami",
    labelPengembangan: "Dalam pengembangan",
    labelYa: "Ya",
    labelTidak: "Tidak",
  },
};
