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
      "Bima Creative Technology, IT Consultant untuk implementasi ERP Odoo, pengembangan sistem, dan layanan IT. Dikerjakan langsung oleh engineer-nya.",
  },

  hero: {
    remah: "About",
    foto: { src: "/hero/rapat.jpg", posisi: "50% 0%" },
    eyebrow: "About",
    judul: "Bima Creative Technology",
    sorot: "Technology",
    teks: "Bima Creative Technology adalah penyedia solusi teknologi rintisan yang berspesialisasi dalam implementasi ERP menggunakan ODOO, pengembangan sistem sesuai kebutuhan, serta rangkaian layanan TI yang komprehensif. Dengan komitmen terhadap inovasi dan keunggulan, kami memberdayakan bisnis untuk mengoptimalkan operasional mereka dan mencapai pertumbuhan berkelanjutan melalui solusi teknologi mutakhir.",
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
      teks: "Menjadi penyedia terkemuka solusi teknologi yang mentransformasi bisnis, dikenal secara global karena inovasi, keandalan, dan komitmen kami memberdayakan bisnis. Kami ingin mengubah cara industri bekerja lewat teknologi mutakhir, sehingga klien kami dapat meraih keberhasilan dan pertumbuhan yang melampaui capaian sebelumnya.",
    },
    {
      judul: "Misi",
      teks: "Menghadirkan solusi teknologi unggul yang disesuaikan dengan kebutuhan unik setiap klien. Kami berupaya melampaui harapan dengan memadukan keahlian, kreativitas, dan dedikasi pada inovasi. Kami membangun kemitraan jangka panjang dengan klien, membantu mereka berkembang di lanskap digital yang terus berubah melalui layanan kami yang menyeluruh dan komitmen teguh pada kualitas.",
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
        teks: "Dikerjakan oleh tenaga profesional dengan pengalaman luas di industri teknologi.",
      },
      {
        judul: "Custom Solutions",
        teks: "Solusi disesuaikan dengan kebutuhan setiap klien, bukan satu paket untuk semua.",
      },
      {
        judul: "Innovation",
        teks: "Kami mengikuti perkembangan teknologi terbaru dan memakainya saat memang berguna untuk pekerjaan Anda.",
      },
      {
        judul: "Client-Centric Approach",
        teks: "Keberhasilan klien didahulukan, dengan hubungan jangka panjang yang dibangun di atas kepercayaan.",
      },
    ],
  },

  siapa: {
    kepala: {
      eyebrow: "Siapa yang mengerjakan",
      judul: "Orang yang Anda ajak bicara adalah orang yang menulis kodenya.",
    },
    paragraf: [
      "BCT dijalankan langsung oleh engineer-nya. Tidak ada tim sales yang menjanjikan sesuatu lalu mengoper pekerjaan ke orang lain yang tidak ikut rapat. Pengalaman lebih dari sepuluh tahun di industri IT dan aplikasi enterprise dipakai langsung di pekerjaan Anda, bukan dijadikan bahan brosur.",
      "Kami sampaikan konsekuensinya sejak awal, karena ini akan memengaruhi Anda: kapasitas kami terbatas, jadi hanya satu proyek custom yang berjalan dalam satu waktu. Kalau slotnya sedang terisi, kami katakan apa adanya dan menawarkan jadwal, bukan menerima lalu menggantung.",
      "Yang Anda dapat sebagai gantinya: keputusan teknis diambil oleh orang yang tahu konsekuensinya, dan tidak ada informasi yang hilang di antara lapisan-lapisan koordinasi.",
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
        teks: "Mulai dari satu proses yang paling sering bikin repot. Kami tanya balik sampai jelas apa yang sebenarnya perlu dibeli — dan apa yang tidak perlu.",
      },
      {
        nomor: "02",
        judul: "Lihat demonya",
        teks: "Sesi demo sekitar 15 menit: Anda melihat bentuk sistemnya bekerja, bukan membaca dokumen tebal. Kalau ternyata tidak cocok dengan cara kerja Anda, lebih baik ketahuan sekarang.",
      },
      {
        nomor: "03",
        judul: "Scope dan harga dikunci",
        teks: "Penawaran memuat scope, timeline, dan angka. Kalau anggaran belum cocok, yang kami sesuaikan adalah scope-nya — bukan kualitas pekerjaannya.",
      },
      {
        nomor: "04",
        judul: "Dipakai, lalu dirawat",
        teks: "Proyek dimulai dengan DP 50%. Untuk layanan bulanan, kontrak minimal enam bulan supaya sistemnya benar-benar terawat, bukan sekadar terpasang.",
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
        judul: "Semuanya diproduktisasi",
        teks: "Scope dan harga ditulis di depan. Yang tidak tertulis tidak dikerjakan diam-diam lalu ditagihkan belakangan, dan tidak juga dijanjikan lisan lalu dilupakan.",
      },
      {
        judul: "Recurring lebih dulu",
        teks: "Kami memprioritaskan pekerjaan yang punya kelanjutan. Sistem yang tidak dirawat pasti rusak, dan biaya memperbaikinya selalu lebih mahal daripada merawatnya.",
      },
      {
        judul: "Demo mengalahkan pitch",
        teks: "Lebih baik Anda melihat sistemnya bekerja lima belas menit daripada membaca proposal berpuluh halaman yang isinya belum tentu ada.",
      },
      {
        judul: "Menang di ceruk, bukan di semua tempat",
        teks: "Retail dan distribusi Indonesia, ditambah kepatuhan lokal seperti akuntansi dan pajak. Di ceruk ini kami tahu detail yang tidak terlihat dari luar.",
      },
      {
        judul: "Sistem, bukan niat",
        teks: "Cara kerja kami sendiri dijalankan dengan checklist dan definisi selesai yang tertulis. Kalau kami tidak disiplin di rumah sendiri, Anda tidak akan menerima hasil yang disiplin.",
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
