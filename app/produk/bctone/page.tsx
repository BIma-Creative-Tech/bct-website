import type { Metadata } from "next";
import { HalamanProduk, metadataProduk } from "@/components/sections";
import { bctone } from "@/content/copy";

/**
 * /produk/bctone
 *
 * Copy: content/copy/bctone.ts · harga & paket: produk[] di content/site.ts.
 * Struktur section-nya bersama di <HalamanProduk> (components/sections).
 *
 * Tabel tier dan daftar industri dirender dari `tierBctone` / `industriBctone` (content/site.ts).
 */
export const metadata: Metadata = metadataProduk(bctone);

export default function HalamanBctone() {
  return <HalamanProduk copy={bctone} />;
}
