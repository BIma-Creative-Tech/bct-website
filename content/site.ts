/**
 * SATU-SATUNYA sumber kebenaran untuk data situs: kontak, produk, harga.
 * Komponen tidak boleh hardcode angka harga atau nomor WA — impor dari sini.
 */

/**
 * Narahubung yang nama dan nomornya tayang publik (/kontak + footer), ditetapkan owner
 * 2026-12-27 (G-61). Entri pertama = tujuan semua tombol WhatsApp umum.
 */
export const narahubung = [
  { nama: "Ade Maryadi", nomor: "0856-4071-8785" },
  { nama: "Rivaldo A.K", nomor: "0821-1248-3501" },
] as const;

/** "0856-4071-8785" → "6285640718785" (format wa.me). */
export function nomorWa(nomor: string): string {
  return nomor.replace(/\D/g, "").replace(/^0/, "62");
}

/**
 * Isi objek ini harus literal semua: nilai hasil fungsi membuat bundler mengirim objek utuh,
 * termasuk `email`, ke JS klien (terjadi di G-61, dijaga scripts/check-pii.mjs).
 */
export const site = {
  name: "Bima Creative Tech",
  shortName: "BCT",
  tagline: "IT Consultant untuk implementasi ERP Odoo, pengembangan sistem, dan layanan IT bagi bisnis di Indonesia.",
  email: "am.ademaryadi@gmail.com",
  // Domain TIDAK lagi di sini (ADR 2026-09-26): URL publik kanonik = env `SITE_URL`
  // runtime (lib/env.ts, lib/site.ts) — metadataBase, canonical, og:url, sitemap, robots.
  location: "",
} as const;

/** `nomor` (dari `narahubung`) hanya untuk tombol milik orang tertentu; default = nomor utama. */
export function waLink(message: string, nomor: string = narahubung[0].nomor): string {
  return `https://wa.me/${nomorWa(nomor)}?text=${encodeURIComponent(message)}`;
}

/**
 * `readonly` di seluruh field bukan gaya-gayaan: `produk` di bawah dideklarasikan
 * `as const` (lihat alasannya di sana), sehingga nilainya bertipe deeply readonly.
 * Kedua tipe ini harus ikut readonly agar `satisfies` di bawah tetap cocok, dan
 * agar komponen yang menerima potongan datanya tidak menjanjikan bisa memutasinya.
 */
/**
 * Teks pengganti SEMUA harga produk dan jasa (keputusan owner 2026-12-27, G-64). Angka harga
 * tidak lagi disimpan di repo ini; jangan menuliskannya kembali di copy atau komponen.
 */
export const labelHarga = "Ask Us for Best Price Without Compromising Service Quality";

export type Paket = {
  readonly nama: string;
  readonly deskripsi: string;
  readonly fitur: readonly string[];
  readonly ctaPesan: string; // pesan prefill WhatsApp
};

export type Produk = {
  readonly slug: string;
  readonly nama: string;
  readonly ringkas: string;
  readonly deskripsi: string;
  readonly paket: readonly Paket[];
};

/**
 * `as const satisfies readonly Produk[]`, BUKAN `: Produk[]` — dua efek yang
 * dibutuhkan sekaligus:
 *
 * 1. `satisfies` tetap memeriksa setiap entri terhadap bentuk `Produk`, jadi field
 *    yang kurang atau salah tipe tetap ditolak compiler seperti sebelumnya.
 * 2. `as const` menahan literal `slug` agar tidak melebar jadi `string`, sehingga
 *    `SlugProduk` di bawah bisa DITURUNKAN dari data ini.
 *
 * Kenapa penting (W2-10 butir b, temuan qa-reviewer 2026-08-26): selama `slug`
 * bertipe `string`, union slug di `content/copy/types.ts` ditulis tangan dan tidak
 * terhubung ke berkas ini — produk keempat bisa ditambahkan TANPA copy dan build
 * tetap hijau, lalu produk tanpa copy itu ikut terender ke beranda dan /pricing.
 * Dengan bentuk sekarang, `produkCopy: Record<SlugProduk, ProdukCopy>` di
 * `content/copy/index.ts` langsung gagal (TS2741) menyebut slug yang copy-nya hilang.
 *
 * Konsekuensi yang harus dipatuhi: nilai di sini hanya boleh dibaca. Komponen yang
 * menerima `produk[].paket` atau `paket[].fitur` mendeklarasikan prop-nya sebagai
 * `readonly` (mis. components/sections/daftar-paket.tsx, daftar-tanda.tsx).
 */
export const produk = [
  {
    slug: "bctone",
    nama: "BCTOne",
    ringkas: "ERP SaaS berbasis Odoo, siap pakai untuk 11 industri, dikelola BCT.",
    deskripsi:
      "BCTOne adalah ERP berlangganan berbasis Odoo. Setiap klien mendapat database dan alamat ERP sendiri, paket modul sesuai industrinya, serta akuntansi dan pajak Indonesia. Hosting, update, dan backup kami yang mengelola.",
    // `fitur` sengaja kosong: cakupan per tier dirender dari `tierBctone` (tabel tier), bukan daftar ini.
    paket: [
      {
        nama: "UMKM",
        deskripsi: "Untuk usaha dengan satu entitas dan beberapa outlet.",
        fitur: [],
        ctaPesan: "Halo BCT, saya ingin konsultasi BCTOne paket UMKM.",
      },
      {
        nama: "Bisnis",
        deskripsi: "Untuk bisnis multi-outlet dengan beberapa PT.",
        fitur: [],
        ctaPesan: "Halo BCT, saya ingin konsultasi BCTOne paket Bisnis.",
      },
      {
        nama: "Enterprise",
        deskripsi: "Untuk grup usaha multi-entitas dengan kebutuhan khusus.",
        fitur: [],
        ctaPesan: "Halo BCT, saya ingin konsultasi BCTOne paket Enterprise.",
      },
    ],
  },
  {
    slug: "bct-insight",
    nama: "BCT Insight",
    ringkas: "Tanya data bisnis Anda dalam Bahasa Indonesia, jawabannya langsung jadi dashboard.",
    deskripsi:
      "BCT Insight terhubung ke database yang sudah Anda punya (read-only, aman), memahami struktur datanya, lalu menjawab pertanyaan bisnis (omzet per cabang, stok menipis, tren penjualan) sebagai chart interaktif yang bisa disusun jadi dashboard. Bisa ditempelkan ke aplikasi yang sudah ada.",
    paket: [
      {
        nama: "Insight Standard",
        deskripsi: "Untuk satu sumber data dan tim kecil.",
        fitur: ["1 koneksi database", "Chat tanya-data Bahasa Indonesia", "Dashboard interaktif", "5 pengguna"],
        ctaPesan: "Halo BCT, saya tertarik paket BCT Insight Standard.",
      },
      {
        nama: "Insight Pro",
        deskripsi: "Multi sumber data, embed ke aplikasi existing, laporan terjadwal.",
        fitur: ["Hingga 3 koneksi database", "Embed dashboard/chat ke aplikasi Anda", "Laporan terjadwal (email/WA)", "Pengguna tak terbatas", "Dukungan prioritas"],
        ctaPesan: "Halo BCT, saya tertarik paket BCT Insight Pro.",
      },
    ],
  },
  {
    slug: "odoo",
    nama: "Implementasi Odoo",
    ringkas: "Implementasi Odoo paket UMKM + perawatan bulanan, termasuk kepatuhan pajak Indonesia.",
    deskripsi:
      "Implementasi Odoo Community dengan scope dan timeline tetap, disesuaikan proses bisnis Anda: penjualan, pembelian, stok, akuntansi dengan CoA PSAK dan PPN. Tersedia frontend modern berbasis Next.js sebagai pembeda, dan Odoo Care agar sistem terawat tanpa Anda pusing.",
    paket: [
      {
        nama: "Implementasi UMKM",
        deskripsi: "Modul standar, timeline tetap, pelatihan tim.",
        fitur: ["Analisa kebutuhan bisnis", "Setup modul standar (sales, purchase, inventory, accounting)", "CoA Indonesia + PPN", "Migrasi data awal", "Pelatihan pengguna"],
        ctaPesan: "Halo BCT, saya ingin konsultasi implementasi Odoo untuk bisnis saya.",
      },
      {
        nama: "Odoo Care",
        deskripsi: "Perawatan dan support teknis maupun fungsional untuk Odoo Anda.",
        fitur: ["Support teknis: server, update, patch, backup", "Support fungsional: alur kerja, konfigurasi, pelatihan ulang", "Jam support bulanan", "Laporan kesehatan sistem", "Opsional: pindah hosting ke server kelolaan BCT"],
        ctaPesan: "Halo BCT, saya tertarik retainer Odoo Care.",
      },
    ],
  },
  {
    slug: "web-apps",
    nama: "Web & Apps",
    ringkas: "Website company profile dengan AI chat, sampai aplikasi web/mobile custom.",
    deskripsi:
      "Paket website company profile berscope tetap yang selesai ±2 minggu, sudah termasuk AI chat berbahasa Indonesia. Untuk kebutuhan khusus, tersedia custom development web dan mobile secara selektif dengan kontrak maintenance.",
    paket: [
      {
        nama: "Company Profile + AI Chat",
        deskripsi: "Scope tetap, selesai ±2 minggu.",
        fitur: ["Desain modern responsive", "AI chat Bahasa Indonesia", "SEO dasar", "Form lead + WhatsApp", "Maintenance opsional"],
        ctaPesan: "Halo BCT, saya tertarik paket website Company Profile + AI Chat.",
      },
      {
        nama: "Custom Development",
        deskripsi: "Web app / mobile app sesuai kebutuhan, selektif, dengan kontrak maintenance.",
        fitur: ["Analisa kebutuhan mendalam", "Web (Next.js) / Mobile (Flutter)", "Wajib kontrak maintenance", "Penanggung jawab teknis tetap"],
        ctaPesan: "Halo BCT, saya ingin diskusi kebutuhan custom development.",
      },
    ],
  },
] as const satisfies readonly Produk[];

/** 11 paket industri BCTOne (urutan tampil). */
export const industriBctone = ["Retail", "F&B", "Jasa", "Bengkel", "Distribusi", "Manufaktur", "Hotel", "Rental", "Perkebunan", "Laundry", "Logistik"] as const;

/** Nilai sel tabel tier: teks biasa, "ya" (✓), atau "tidak" (–). Urutan nilai = urutan paket BCTOne di produk[]. */
export type NilaiTier = string;
export const tierBctone: readonly { label: string; nilai: readonly [NilaiTier, NilaiTier, NilaiTier]; pengembangan?: boolean }[] = [
  { label: "Pengguna", nilai: ["5", "25", "Sesuai kontrak"] },
  { label: "Device kasir", nilai: ["3", "10", "Sesuai kontrak"] },
  { label: "Outlet / PT", nilai: ["2 / 1", "10 / maks. 3", "Multi-entitas"] },
  { label: "Transaksi per bulan", nilai: ["5.000", "50.000", "Fair use"] },
  { label: "Ekspor laporan", nilai: ["ya", "ya", "ya"] },
  { label: "BCT Insight", nilai: ["Standard", "Kustom", "Kustom"] },
  { label: "Website profil usaha", nilai: ["ya", "ya", "ya"] },
  { label: "Domain sendiri & API", nilai: ["tidak", "ya", "ya"] },
  { label: "SLA & SSO perusahaan", nilai: ["tidak", "tidak", "ya"] },
  { label: "Implementasi khusus", nilai: ["tidak", "tidak", "ya"] },
  { label: "BCT Agent", nilai: ["ya", "ya", "ya"], pengembangan: true },
];

/**
 * Union slug produk — DITURUNKAN dari `produk` di atas, jangan pernah ditulis ulang.
 *
 * Ini pengikat antara sumber kebenaran (berkas ini) dan copy: `ProdukCopy["slug"]`
 * di `content/copy/types.ts` dan `ItemNavProduk["slug"]` di `content/copy/umum.ts`
 * memakai tipe ini, sehingga menambah/menghapus produk di sini otomatis menuntut
 * copy dan item nav-nya menyusul — ketahuan saat `tsc`/`next build`, bukan saat
 * pengunjung melihat produk tanpa halaman.
 */
export type SlugProduk = (typeof produk)[number]["slug"];

/**
 * Satu butir rekam jejak. `readonly` di tiap field karena `bukti` di bawah
 * dideklarasikan `as const` — alasannya sama dengan `Produk`/`Paket` di atas.
 */
export type Bukti = {
  /** Penanda stabil. BUKAN teks yang tayang. */
  readonly kunci: string;
  readonly angka: string;
  readonly label: string;
};

/**
 * `as const satisfies readonly Bukti[]` — alasannya persis sama dengan `produk`
 * di atas.
 *
 * `kunci` = penanda stabil tiap butir (key React), bukan teks yang tayang.
 */
export const bukti = [
  { kunci: "pengalaman", angka: "10+ tahun", label: "pengalaman industri IT & enterprise apps" },
  { kunci: "komdigi", angka: "KOMDIGI", label: "webapp perizinan e-Telekomunikasi" },
  { kunci: "retail", angka: "Retail", label: "domain expertise dari pengalaman langsung" },
] as const satisfies readonly Bukti[];

/**
 * Angka ringkas di bawah tombol hero beranda. Sumber: owner, 2026-09-24
 * ("Project 30+, Client 10+, Pengalaman 10+"). Ubah angkanya HANYA di sini.
 * `pengalaman` sengaja sama dengan `bukti[kunci="pengalaman"]` (10+ tahun) —
 * bila salah satunya berubah, ubah keduanya.
 */
export type Statistik = {
  readonly kunci: string;
  readonly angka: string;
  readonly label: string;
};

export const statistik = [
  { kunci: "proyek", angka: "30+", label: "Total proyek" },
  { kunci: "klien", angka: "10+", label: "Total klien" },
  { kunci: "pengalaman", angka: "10+ tahun", label: "Total pengalaman" },
] as const satisfies readonly Statistik[];

/**
 * Klien yang logo dan namanya boleh tampil publik — disetujui owner 2026-12-27 (G-67), sumber:
 * company profile BCT; DRMS dan Java Stunt Indonesia ditambahkan owner (G-58).
 * `logo.src` = berkas di public/klien/, `lebar`/`tinggi` = ukuran aslinya.
 */
export type Klien = {
  readonly nama: string;
  /** Logo hanya lambang tanpa tulisan: nama klien ditulis di bawahnya. */
  readonly lambang?: true;
  readonly logo: { readonly src: string; readonly lebar: number; readonly tinggi: number };
};

export const klien = {
  "komdigi": { nama: "Kementerian Komunikasi dan Digital", logo: { src: "/klien/komdigi.png", lebar: 348, tinggi: 300 } },
  "kementerian-kebudayaan": { nama: "Kementerian Kebudayaan", logo: { src: "/klien/kementerian-kebudayaan.png", lebar: 319, tinggi: 320 } },
  "museum-cagar-budaya": { nama: "Museum dan Cagar Budaya", logo: { src: "/klien/museum-cagar-budaya.png", lebar: 480, tinggi: 268 } },
  "sps": { nama: "PT Satria Pakarti Sukses", logo: { src: "/klien/sps.png", lebar: 148, tinggi: 82 } },
  "pit-elektronik": { nama: "PIT Elektronik", logo: { src: "/klien/pit-elektronik.png", lebar: 480, tinggi: 109 } },
  "borneo-sinergi-abadi": { nama: "PT Borneo Sinergi Abadi", logo: { src: "/klien/borneo-sinergi-abadi.png", lebar: 480, tinggi: 203 } },
  "kem-chicks": { nama: "Kem Chicks", logo: { src: "/klien/kem-chicks.png", lebar: 269, tinggi: 214 } },
  "drms": { nama: "DRMS", lambang: true, logo: { src: "/klien/drms.png", lebar: 288, tinggi: 288 } },
  "java-stunt": {
    nama: "Java Stunt Indonesia",
    lambang: true,
    logo: { src: "/klien/java-stunt.png", lebar: 94, tinggi: 94 },
  },
} as const satisfies Record<string, Klien>;

export type KunciKlien = keyof typeof klien;
