import type { Metadata } from "next";
import { HalamanProduk, metadataProduk } from "@/components/sections";
import { bctInsight } from "@/content/copy";

/**
 * /produk/bct-insight
 *
 * Rute literal (bukan /produk/[slug]) supaya tiap produk bisa diberi perlakuan
 * sendiri kelak tanpa membongkar rute. Seluruh struktur section tinggal di
 * <HalamanProduk>, jadi halaman ini hanya memilih copy dan menyusun metadata.
 *
 * Copy: content/copy/bct-insight.ts · harga & paket: produk[] di content/site.ts.
 */
export const metadata: Metadata = metadataProduk(bctInsight);

export default function HalamanBctInsight() {
  return <HalamanProduk copy={bctInsight} />;
}
