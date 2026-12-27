import type { ProdukCopy } from "./types";
import { pembandingBctoneOdoo } from "./pembanding";

/**
 * Copy halaman /produk/odoo.
 *
 * Nama paket ("Implementasi UMKM", "Odoo Care") dan angka harga TIDAK ditulis di sini —
 * dirender dari `produk[]` di content/site.ts. Body copy menyebut layanannya secara
 * deskriptif ("perawatan bulanan") agar tidak menduplikasi nama paket.
 *
 * Sumber fakta: content/site.ts (Odoo Community, modul standar, CoA Indonesia + PPN,
 * migrasi data awal, pelatihan, hosting terkelola, backup harian, patch, jam support,
 * laporan kesehatan), bct-internal/docs/flight-plan.md (mesin kas + recurring, scope tetap, DP 50%,
 * kontrak recurring min. 6 bulan, ceruk retail + kepatuhan lokal), bct-internal/docs/build-plan.md
 * (frontend Next.js metadata-driven, jalur "Implementasi Odoo Premium" single-tenant).
 */

export const odoo: ProdukCopy = {
  slug: "odoo",

  meta: {
    title: "Implementasi Odoo & perawatan",
    description:
      "Implementasi Odoo Community dengan scope dan timeline tetap: penjualan, stok, akuntansi CoA Indonesia dan PPN. Plus perawatan bulanan setelah go-live.",
  },

  hero: {
    remah: "Implementasi Odoo",
    foto: { src: "/hero/lobi.jpg", posisi: "30% 60%" },
    eyebrow: "Produk · ERP",
    judul: "ERP yang benar-benar dipakai staf Anda.",
    teks: "Implementasi Odoo Community dengan scope dan timeline yang dikunci sejak penawaran: penjualan, pembelian, stok, dan akuntansi dengan chart of account Indonesia serta PPN. Setelah go-live, kami tetap merawat sistemnya.",
    primer: {
      label: "Konsultasi via WhatsApp",
      pesan: "Halo BCT, saya ingin konsultasi implementasi Odoo untuk bisnis saya.",
    },
    sekunder: {
      label: "Lihat semua paket",
      href: "/pricing",
    },
  },

  masalah: {
    kepala: {
      eyebrow: "Masalah",
      judul: "ERP gagal bukan karena fiturnya kurang.",
      teks: "Empat pola kegagalan yang paling sering terjadi, dan cara kami menghindarinya.",
    },
    poin: [
      {
        judul: "Data operasional tercecer",
        teks: "Stok di spreadsheet, penjualan di aplikasi kasir, tagihan di buku catatan. Tutup buku bulanan berubah jadi pekerjaan merekonstruksi kejadian.",
      },
      {
        judul: "Proyek molor dan membengkak",
        teks: "Implementasi ERP sering dibuka tanpa batas scope, lalu setiap permintaan baru masuk begitu saja. Kami mengunci scope dan timeline di penawaran; perubahan dihitung terpisah dan disepakati dulu.",
      },
      {
        judul: "Kepatuhan diurus belakangan",
        teks: "Chart of account dan PPN disiapkan sejak konfigurasi awal mengikuti praktik akuntansi Indonesia, sebelum sistem berisi ribuan transaksi.",
      },
      {
        judul: "Setelah go-live, tidak ada yang merawat",
        teks: "Server tidak dipantau, backup tidak pernah diuji, update tertunda berbulan-bulan. Ini penyebab gagal yang paling sering, padahal paling mudah dicegah.",
      },
    ],
  },

  caraKerja: {
    kepala: {
      eyebrow: "Cara kerja",
      judul: "Yang Anda dapat, urut dari awal.",
      teks: "Semua tahap di bawah masuk dalam paket implementasi berscope tetap.",
    },
    langkah: [
      {
        nomor: "01",
        judul: "Pemetaan proses",
        teks: "Kami telusuri alur kerja Anda hari ini: siapa mencatat apa, di titik mana informasinya hilang, dan laporan mana yang sebenarnya dipakai untuk mengambil keputusan.",
      },
      {
        nomor: "02",
        judul: "Setup modul standar",
        teks: "Penjualan, pembelian, stok, dan akuntansi disiapkan mengikuti proses yang sudah dipetakan. Kami mengutamakan modul standar karena biaya perawatannya jauh lebih murah dalam jangka panjang.",
      },
      {
        nomor: "03",
        judul: "Akuntansi Indonesia",
        teks: "Chart of account disusun mengikuti praktik akuntansi Indonesia, dan PPN disiapkan sejak konfigurasi awal.",
      },
      {
        nomor: "04",
        judul: "Migrasi data awal",
        teks: "Master data (pelanggan, pemasok, produk, dan saldo awal) dipindahkan dan dicocokkan sebelum sistem dinyatakan siap dipakai.",
      },
      {
        nomor: "05",
        judul: "Pelatihan tim",
        teks: "ERP berhasil kalau staf Anda memakainya setiap hari. Karena itu pelatihan memakai proses dan data Anda sendiri.",
      },
    ],
  },

  tambahan: [
    {
      id: "perawatan",
      kepala: {
        eyebrow: "Setelah go-live",
        judul: "Sistem yang hidup butuh dirawat, bukan hanya dipasang.",
        teks: "Tersedia Odoo Care: perawatan dan support untuk sistem Odoo Anda, baik sisi teknis (server, update, patch, backup) maupun fungsional (alur kerja, konfigurasi, pelatihan ulang). Ada jatah jam support tiap bulan plus laporan kesehatan sistem, dan bila perlu hosting bisa dipindah ke server yang kami kelola. Kontrak minimal enam bulan, karena manfaatnya baru terasa setelah beberapa siklus tutup buku.",
      },
    },
    {
      id: "frontend",
      kepala: {
        eyebrow: "Opsional",
        judul: "Tampilan modern di atas Odoo.",
        teks: "Antarmuka bawaan Odoo dirancang untuk pengguna back-office. Kalau sistemnya juga akan dipakai staf lapangan atau pelanggan Anda, tersedia frontend berbasis Next.js di atas data Odoo yang sama, lebih ringan dan lebih cepat dipahami orang yang tidak dilatih ERP. Bagian ini dihitung sebagai pekerjaan terpisah dari paket implementasi.",
      },
    },
  ],

  untukSiapa: {
    kepala: {
      eyebrow: "Untuk siapa",
      judul: "Kami tidak mengambil semua proyek ERP.",
    },
    labelCocok: "Cocok kalau",
    cocok: [
      "Bisnis Anda retail atau distribusi dengan stok yang harus dipantau lintas lokasi.",
      "Transaksi sudah rutin dan cukup banyak, tapi pencatatannya masih terpisah-pisah.",
      "Anda butuh pembukuan yang rapi untuk keperluan pajak, audit, atau pengajuan pendanaan.",
      "Ada minimal satu orang di tim Anda yang siap jadi penanggung jawab sistem sehari-hari.",
    ],
    labelBelumCocok: "Belum cocok kalau",
    belumCocok: [
      "Yang dicari adalah implementasi ERP termurah tanpa pendampingan; kami tidak bermain di sana.",
      "Proses bisnisnya belum stabil dan masih berubah tiap bulan; memasang ERP sekarang hanya akan mengunci kekacauan itu.",
      "Tidak ada rencana perawatan setelah go-live sama sekali.",
    ],
  },

  paket: {
    eyebrow: "Harga",
    judul: "Implementasi berscope tetap, perawatan bulanan terpisah.",
    teks: "Proyek dimulai dengan DP 50%. Harganya kami bahas langsung dengan Anda, lalu dikunci di penawaran tertulis setelah proses Anda dipetakan.",
  },

  pembanding: pembandingBctoneOdoo,

  faq: {
    kepala: {
      eyebrow: "Pertanyaan",
      judul: "Pertanyaan seputar implementasi Odoo.",
    },
    item: [
      {
        tanya: "Odoo versi apa yang dipakai?",
        jawab: "Odoo Community. Lisensi Enterprise tidak diwajibkan, sehingga Anda hanya membayar implementasi dan perawatan, tanpa biaya lisensi per pengguna.",
      },
      {
        tanya: "Bagaimana kalau kebutuhan kami di luar modul standar?",
        jawab: "Kebutuhan di luar paket dihitung terpisah sebagai pengembangan tambahan dan disepakati sebelum dikerjakan. Kami akan menawarkan menyesuaikan proses ke modul standar lebih dulu, karena biaya perawatan jangka panjangnya jauh lebih ringan.",
      },
      {
        tanya: "Apakah perawatan bulanan wajib diambil?",
        jawab: "Untuk implementasi, sangat kami sarankan karena sistem yang tidak dipantau dan tidak di-backup adalah risiko yang menumpuk diam-diam. Untuk pekerjaan custom development, kontrak perawatan memang kami wajibkan.",
      },
      {
        tanya: "Kenapa harganya tidak dicantumkan?",
        jawab: "Karena scope-nya berbeda-beda: jumlah modul, kerumitan data yang dimigrasikan, dan jumlah pengguna yang dilatih. Angka pastinya muncul di penawaran setelah proses Anda dipetakan.",
      },
      // [TANYA-OWNER] Belum bisa dijawab dari docs, jadi sengaja TIDAK ditulis:
      // 1. Berapa lama durasi implementasi tipikal (mis. "8-12 minggu")?
      // 2. Apakah addon Coretax / e-Faktur (XSD DJP) dan suite UU PDP dari repo
      //    odoo-platform boleh dijual sebagai bagian paket BCT? Lihat
      //    bct-internal/docs/build-plan.md (risiko 1); sampai jelas, jangan dipromosikan.
      // 3. Kebijakan kepemilikan & serah terima data bila kerja sama berakhir.
    ],
  },

  penutup: {
    eyebrow: "Langkah berikutnya",
    judul: "Mulai dari proses yang paling sering bocor.",
    teks: "Ceritakan bagian mana yang paling sering salah catat atau paling lama diselesaikan. Dari situ kami bisa memperkirakan scope dan angkanya tanpa perlu rapat panjang.",
    primer: {
      label: "Diskusi via WhatsApp",
      pesan: "Halo BCT, saya ingin bahas kebutuhan ERP Odoo untuk bisnis saya.",
    },
    sekunder: {
      label: "Lihat Work",
      href: "/work",
    },
  },
};
