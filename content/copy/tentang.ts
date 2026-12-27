import type { BlokCta, HeroCopy, KepalaSection, Langkah, MetaCopy, Poin } from "./types";

/**
 * Copy halaman /tentang.
 *
 * Nama perusahaan, lokasi, dan kontak diambil dari `site` di content/site.ts.
 * Angka bukti diambil dari `bukti[]` di content/site.ts.
 *
 * Sumber fakta: bct-internal/docs/flight-plan.md (lima prinsip operasi, aturan
 * harga, gate Odoo SaaS), bct-internal/docs/build-plan.md (urutan Website -> Bima Insight -> Odoo SaaS,
 * DoD ketat + dokumentasi sambil jalan), CLAUDE.md (studio solo, ceruk retail).
 */

export type TentangCopy = {
  meta: MetaCopy;
  hero: HeroCopy;
  /** Visi lalu misi — `judul` = judul kartu ("Visi"/"Misi"), `teks` = isinya. */
  visiMisi: Poin[];
  /** "Why Bima's?" dari company profile. */
  kenapa: { kepala: KepalaSection; poin: Poin[] };
  siapa: {
    kepala: KepalaSection;
    paragraf: string[];
  };
  caraKerja: { kepala: KepalaSection; langkah: Langkah[] };
  prinsip: {
    kepala: KepalaSection;
    poin: Poin[];
  };
  rekamJejak: {
    tampil: boolean;
    kepala: KepalaSection;
    tautan: { label: string; href: string };
  };
  penutup: BlokCta;
};

export const tentang: TentangCopy = {
  meta: {
    title: "Tentang BCT",
    description:
      "Bima Creative Tech, IT Consultant untuk implementasi ERP Odoo, pengembangan sistem, dan layanan IT. Dikerjakan langsung oleh engineer-nya.",
  },

  hero: {
    remah: "About",
    foto: { src: "/hero/rapat.jpg", posisi: "50% 0%" },
    eyebrow: "About",
    judul: "Bima Creative Tech",
    sorot: "Tech",
    teks: "Bima Creative Tech (BCT) adalah IT Consultant di Indonesia. Kami mengerjakan implementasi ERP Odoo, membangun sistem sesuai kebutuhan, dan merawat aplikasi setelah dipakai. Klien kami mulai dari instansi pemerintah seperti KOMDIGI sampai UMKM.",
    primer: {
      label: "Kontak via WhatsApp",
      pesan: "Halo BCT, saya baru baca profil perusahaan Anda dan ingin kenalan.",
    },
    sekunder: {
      label: "Lihat Services",
      href: "/#services",
    },
  },

  // Sumber: rumusan visi & misi dari owner (EN), diterjemahkan 2026-09-24.
  visiMisi: [
    {
      judul: "Visi",
      teks: "Menjadi penyedia solusi teknologi yang dipercaya untuk mengubah cara bisnis bekerja, dikenal karena inovasi dan keandalannya, di Indonesia maupun di tingkat global. Kami ingin klien kami tumbuh lebih jauh dari capaian mereka sebelumnya.",
    },
    {
      judul: "Misi",
      teks: "Menghadirkan solusi teknologi yang dirancang untuk kebutuhan masing-masing klien, dengan memadukan keahlian, kreativitas, dan inovasi. Kami membangun kemitraan jangka panjang dan mendampingi klien berkembang di dunia digital lewat layanan yang menyeluruh dan kualitas yang terjaga.",
    },
  ],

  // Sumber: company profile BCT, slide "Why Bima's?" (EN), diterjemahkan 2026-12-27.
  kenapa: {
    kepala: {
      eyebrow: "Why BCT",
      judul: "Kenapa bekerja dengan BCT?",
      sorot: "BCT?",
    },
    poin: [
      {
        judul: "Expertise",
        teks: "Lebih dari 10 tahun di IT dan aplikasi enterprise, termasuk membangun sistem perizinan elektronik KOMDIGI.",
      },
      {
        judul: "Custom Solutions",
        teks: "Proses bisnis Anda kami petakan dulu, baru sistemnya ditentukan. Modul standar dipakai kalau sudah cukup, pengembangan khusus kalau memang perlu.",
      },
      {
        judul: "Innovation",
        teks: "Teknologi baru seperti AI kami pakai saat memang membantu, misalnya tanya-data di Bima Insight dan AI chat di website.",
      },
      {
        judul: "Client-Centric Approach",
        teks: "Setelah sistem berjalan, kami tetap mendampingi: perawatan, perbaikan, dan pengembangan berikutnya.",
      },
    ],
  },

  siapa: {
    kepala: {
      eyebrow: "Siapa yang mengerjakan",
      judul: "Anda bicara langsung dengan engineer yang mengerjakan sistemnya.",
    },
    paragraf: [
      "Di BCT, proyek ditangani langsung oleh engineer berpengalaman lebih dari sepuluh tahun di IT dan aplikasi enterprise, dari analisa kebutuhan sampai serah terima. Tidak ada perantara antara Anda dan orang yang membangun sistemnya, jadi informasi tidak hilang di tengah jalan.",
      "Tim inti BCT bekerja dengan dukungan AI agent untuk analisa, penulisan kode, dan pengujian. Setiap hasil kerja AI ditinjau engineer kami dan melewati pengujian otomatis sebelum sampai ke Anda. Hasilnya, pekerjaan selesai lebih cepat dan kualitasnya tetap terjaga.",
      "Untuk proyek yang lebih besar, kapasitas tim kami tambah sesuai kebutuhan, dengan penanggung jawab teknis yang tetap dari awal sampai serah terima.",
    ],
    // [TANYA-OWNER] Untuk section ini owner perlu memutuskan:
    // 1. Nama lengkap dan jabatan yang boleh ditampilkan publik.
    // 2. Apakah menampilkan foto profil dan tautan LinkedIn/GitHub.
    // 3. Ringkasan karier satu-dua kalimat (perusahaan/peran yang boleh disebut).
    // 4. Tahun pendirian PT dan nomor legalitas — belum ada di docs, jadi tidak ditulis.
  },

  caraKerja: {
    kepala: {
      eyebrow: "Cara BCT Bekerja",
      judul: "Empat langkah, tanpa proposal tebal.",
      sorot: "tanpa proposal tebal.",
      teks: "Kami menjual pekerjaan yang scope-nya jelas. Kalau ada yang tidak masuk akal untuk bisnis Anda, kami sampaikan sejak awal.",
    },
    langkah: [
      {
        nomor: "01",
        judul: "Ceritakan yang macet",
        teks: "Mulai dari satu proses yang paling sering bikin repot. Kami tanya balik sampai jelas apa yang sebenarnya perlu dibeli dan apa yang tidak perlu.",
      },
      {
        nomor: "02",
        judul: "Lihat demonya",
        teks: "Sesi demo sekitar 15 menit untuk melihat sistemnya bekerja langsung. Kalau ternyata tidak cocok dengan cara kerja Anda, lebih baik ketahuan sekarang.",
      },
      {
        nomor: "03",
        judul: "Scope dan harga dikunci",
        teks: "Penawaran memuat scope, timeline, dan angka. Kalau anggaran belum cocok, scope-nya yang kami sesuaikan. Kualitasnya tetap.",
      },
      {
        nomor: "04",
        judul: "Dipakai, lalu dirawat",
        teks: "Proyek dimulai dengan DP 50%. Untuk layanan bulanan, kontrak minimal enam bulan supaya sistemnya terawat dengan baik.",
      },
    ],
  },

  prinsip: {
    kepala: {
      eyebrow: "Prinsip operasi",
      judul: "Lima aturan yang mengatur pekerjaan sehari-hari.",
    },
    poin: [
      {
        judul: "Semua tertulis di penawaran",
        teks: "Scope dan harga ditulis di depan. Pekerjaan yang tidak tertulis tidak ditagihkan diam-diam, dan janji lisan tidak dilupakan.",
      },
      {
        judul: "Sistem dirawat setelah berjalan",
        teks: "Kami mendampingi sistem setelah go-live, karena sistem yang tidak dirawat lama-lama bermasalah dan biaya memperbaikinya lebih mahal daripada merawatnya.",
      },
      {
        judul: "Demo lebih dulu",
        teks: "Anda melihat sistemnya bekerja lima belas menit lebih dulu, sebelum membaca proposal panjang.",
      },
      {
        judul: "Paham retail, distribusi, dan pajak Indonesia",
        teks: "Kami banyak bekerja di retail dan distribusi, termasuk akuntansi dan pajak lokal, jadi detail yang sering terlewat sudah kami kenal.",
      },
      {
        judul: "Kerja dengan checklist yang jelas",
        teks: "Setiap pekerjaan punya checklist dan definisi selesai yang tertulis, supaya hasil yang Anda terima konsisten.",
      },
    ],
  },

  rekamJejak: {
    // Disembunyikan sementara atas permintaan owner (2026-12-27, G-64); `true` = tayang lagi.
    tampil: false,
    kepala: {
      eyebrow: "Rekam jejak",
      judul: "Yang bisa kami tunjukkan hari ini.",
      teks: "Ringkasan pengalaman kami. Daftar proyek lengkapnya ada di halaman Work.",
    },
    tautan: {
      label: "Lihat semua Work",
      href: "/work",
    },
  },

  penutup: {
    eyebrow: "Langkah berikutnya",
    judul: "Kalau cara kerja ini masuk akal buat Anda, mari bicara.",
    teks: "Obrolan pertama tidak perlu formal. Cukup ceritakan bisnis Anda dan bagian mana yang sedang paling menyita waktu.",
    primer: {
      label: "Mulai obrolan di WhatsApp",
      pesan: "Halo BCT, saya sudah baca halaman Tentang dan ingin diskusi kebutuhan bisnis saya.",
    },
    sekunder: {
      label: "Lihat semua layanan",
      href: "/pricing",
    },
  },
};
