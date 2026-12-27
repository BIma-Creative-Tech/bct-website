import type { Metadata } from "next";
import {
  BlokCtaPenutup,
  DaftarProyek,
  HeroHalaman,
  KepalaSection,
  SectionHalaman,
  metadataHalaman,
} from "@/components/sections";
import { proyek, studiKasus } from "@/content/copy";

/** /work — menu "Work". Copy dan daftar proyek: content/copy/studi-kasus.ts. */
export const metadata: Metadata = metadataHalaman(studiKasus.meta, "/work");

export default function HalamanStudiKasus() {
  return (
    <>
      <HeroHalaman hero={studiKasus.hero} idJudul="judul-utama" />
      <SectionHalaman idJudul="judul-daftar" latar="surface">
        <KepalaSection kepala={studiKasus.daftar} idJudul="judul-daftar" />
        <DaftarProyek item={proyek} />
      </SectionHalaman>
      <BlokCtaPenutup cta={studiKasus.penutup} idJudul="judul-penutup" />
    </>
  );
}
