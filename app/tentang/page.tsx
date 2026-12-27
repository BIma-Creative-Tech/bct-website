import type { Metadata } from "next";
import { HalamanTentang, metadataHalaman } from "@/components/sections";
import { tentang } from "@/content/copy";

/**
 * /tentang — profil BCT: posisi, siapa yang mengerjakan, kenapa BCT, cara kerja,
 * prinsip operasi, dan rekam jejak.
 *
 * Copy: content/copy/tentang.ts · angka bukti, nama, dan lokasi: content/site.ts.
 * Struktur section-nya di <HalamanTentang> (components/sections/halaman-tentang.tsx).
 *
 * `tentang.rekamJejak.tautan` disaring `tautanHidup()` (content/rute.ts) di <HalamanTentang>.
 */
export const metadata: Metadata = metadataHalaman(tentang.meta, "/tentang");

export default function HalamanProfilBct() {
  return <HalamanTentang copy={tentang} />;
}
