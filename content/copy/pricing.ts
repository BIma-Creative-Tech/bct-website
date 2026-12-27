import type { BlokCta, Faq, HeroCopy, KepalaSection, MetaCopy, Poin } from "./types";

/**
 * Copy halaman /pricing.
 *
 * TIDAK ADA satu pun angka harga di file ini. Seluruh kartu paket dirender dari
 * `produk[].paket` di content/site.ts; harganya selalu `labelHarga` (G-64).
 * Angka yang muncul di sini hanya kebijakan (diskon maks. 20%, DP 50%, kontrak 6 bulan)
 * yang bersumber dari bct-internal/docs/flight-plan.md — bukan harga.
 */

export type PricingCopy = {
  meta: MetaCopy;
  hero: HeroCopy;
  /** Kepala untuk daftar kartu paket; kartunya dari content/site.ts. */
  daftarPaket: KepalaSection;
  kebijakan: {
    kepala: KepalaSection;
    poin: Poin[];
  };
  catatanIndikatif: {
    judul: string;
    teks: string;
  };
  rateCardPdf: {
    kepala: KepalaSection;
    label: string;
    /** Berkas belum ada di repo; blok ini belum dirender — lihat catatan STATUS di bawah (W2-11). */
    href: string;
  };
  faq: {
    kepala: KepalaSection;
    item: Faq[];
  };
  penutup: BlokCta;
};

export const pricing: PricingCopy = {
  meta: {
    title: "Paket & harga",
    description:
      "Paket layanan BCT: implementasi Odoo, langganan dashboard data, website, dan aplikasi. Hubungi kami untuk harga terbaik tanpa mengurangi kualitas layanan.",
  },

  hero: {
    remah: "Pricing",
    foto: { src: "/hero/lobi.jpg", posisi: "80% 40%" },
    eyebrow: "Pricing",
    judul: "Harga terbaik, kualitas tetap terjaga.",
    sorot: "kualitas tetap terjaga.",
    teks: "Setiap bisnis punya kebutuhan yang berbeda. Lihat isi paketnya di bawah, lalu ceritakan kebutuhan Anda. Kami siapkan harga yang sesuai, tertulis di penawaran.",
    primer: {
      label: "Tanya harga untuk kebutuhan saya",
      pesan: "Halo BCT, saya sudah lihat daftar paketnya. Bisa bantu perkirakan harganya untuk kebutuhan saya?",
    },
    sekunder: {
      label: "Lihat cara kerja kami",
      href: "/tentang",
    },
  },

  daftarPaket: {
    eyebrow: "Paket",
    judul: "Semua paket kami, beserta isinya.",
    teks: "Bandingkan isi tiap paket, lalu tanyakan harga terbaiknya lewat WhatsApp.",
  },

  kebijakan: {
    kepala: {
      eyebrow: "Kebijakan harga",
      judul: "Enam aturan yang tidak kami langgar.",
      teks: "Aturan ini berlaku sama untuk klien pertama maupun klien kesepuluh. Menuliskannya di depan lebih hemat waktu bagi kita berdua.",
    },
    poin: [
      {
        judul: "Harga dikunci di penawaran tertulis",
        teks: "Setelah scope Anda jelas, harganya kami tulis di penawaran. Pekerjaan di luar scope dihitung terpisah dan disepakati dulu sebelum dikerjakan.",
      },
      {
        judul: "Diskon maksimal 20%, hanya untuk kerabat",
        teks: "Di luar itu tidak ada potongan. Dan kami tidak pernah mengerjakan gratis — pekerjaan gratis selalu jadi pekerjaan yang tidak selesai.",
      },
      {
        judul: "Nego lewat scope, bukan lewat harga",
        teks: "Kalau anggaran belum cocok, yang kami potong adalah bagian pekerjaannya, bukan angkanya. Dengan begitu standar pengerjaan yang tersisa tetap sama.",
      },
      {
        judul: "Harga mengikuti nilai, bukan jam",
        teks: "Anda membayar hasil dan tanggung jawab atas hasil itu, bukan berapa lama kami duduk di depan layar. Jadi kami tidak dirugikan kalau bekerja lebih efisien.",
      },
      {
        judul: "Layanan bulanan berkontrak minimal 6 bulan",
        teks: "Sistem baru butuh beberapa siklus sebelum benar-benar melekat di kebiasaan tim. Kontrak enam bulan menjaga proses itu selesai, bukan berhenti di bulan kedua.",
      },
      {
        judul: "Proyek dimulai dengan DP 50%",
        teks: "Standar yang wajar untuk kedua pihak: kami mengalokasikan waktu dan menolak pekerjaan lain, Anda mendapat kepastian jadwal.",
      },
    ],
  },

  catatanIndikatif: {
    judul: "Kenapa harganya tidak dicantumkan?",
    teks: "Karena scope tiap bisnis berbeda: jumlah modul, kerumitan data yang dipindahkan, dan jumlah pengguna. Dengan memahami kebutuhan Anda lebih dulu, harga yang kami tawarkan sesuai dengan pekerjaannya, tanpa mengurangi kualitas layanan.",
  },

  rateCardPdf: {
    kepala: {
      eyebrow: "Unduh",
      judul: "Perlu versi yang bisa dibawa ke rapat?",
      teks: "Rate card lengkap tersedia dalam satu berkas PDF, isinya sama persis dengan halaman ini.",
    },
    label: "Unduh rate card (PDF)",
    // STATUS (keputusan owner 2026-08-25, saat W2-02): blok ini sengaja TIDAK dirender
    // oleh app/pricing/page.tsx sampai berkas `public/rate-card-bct.pdf` disediakan
    // owner — berkasnya belum ada di repo, dan tombol unduh yang menunjuk berkas kosong
    // lebih merugikan daripada tidak ada tombol sama sekali.
    //
    // JANGAN HAPUS field ini meski untuk sementara nol pemakai: copy dan tipenya sudah
    // final, tinggal disambungkan begitu berkasnya masuk. Penyambungan dilacak sebagai
    // item checklist tersendiri, W2-11 di docs/checklist.md, dan wajib selesai sebelum
    // rilis karena "rate card PDF bisa diunduh" ada di Definition of Done situs.
    href: "/rate-card-bct.pdf",
  },

  faq: {
    kepala: {
      eyebrow: "Pertanyaan",
      judul: "Sebelum Anda bertanya.",
    },
    item: [
      {
        tanya: "Bisa dikerjakan bertahap?",
        jawab: "Bisa, dan biasanya justru itu yang kami sarankan. Mulai dari bagian yang paling mendesak, buktikan dulu bahwa sistemnya dipakai, baru tambah bagian berikutnya.",
      },
      {
        tanya: "Ada diskon untuk pembayaran di muka penuh?",
        jawab: "Tidak ada. Satu-satunya potongan yang kami kenal adalah diskon kerabat maksimal 20%. Kalau anggaran belum cocok, jalannya adalah menyesuaikan scope.",
      },
      // [TANYA-OWNER] Empat pertanyaan berikut sengaja TIDAK ditulis karena jawabannya
      // tidak ada di docs. Kirimkan jawabannya dan akan kami tambahkan sebagai FAQ:
      // 1. Apakah angka di rate card sudah termasuk PPN atau belum termasuk?
      // 2. Kebijakan pembatalan/refund bila proyek dihentikan di tengah jalan.
      // 3. Biaya pihak ketiga yang ditanggung klien (VPS, domain, kuota AI, lisensi).
      // 4. Kebijakan kenaikan harga untuk kontrak recurring: apakah klien lama dikunci
      //    di harga awal? (lihat bct-internal/docs/flight-plan.md)
    ],
  },

  penutup: {
    eyebrow: "Langkah berikutnya",
    judul: "Angka pasti butuh scope yang pasti.",
    teks: "Ceritakan kebutuhan Anda secara ringkas — berapa cabang, sistem apa yang sudah dipakai, apa yang paling mendesak. Kami balas dengan perkiraan angka dan bagian mana yang sebaiknya dikerjakan lebih dulu.",
    primer: {
      label: "Minta perkiraan via WhatsApp",
      pesan: "Halo BCT, saya ingin minta perkiraan harga sesuai kebutuhan bisnis saya.",
    },
    sekunder: { label: "Lihat Work", href: "/work" },
  },
};
