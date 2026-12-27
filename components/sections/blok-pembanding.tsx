import Link from "next/link";
import { propsReveal } from "@/components/reveal";
import { fokusRing, kelas, tautanTeks } from "@/components/styles";
import type { PembandingCopy } from "@/content/copy";
import { ruteHidup } from "@/content/rute";
import type { SlugProduk } from "@/content/site";
import { DaftarTanda } from "./daftar-tanda";
import { KepalaSection } from "./kepala-section";
import { SectionHalaman } from "./section-halaman";

/**
 * Blok "BCTOne atau Implementasi Odoo?": dua kartu berdampingan. Kartu yang tautannya menuju
 * halaman yang sedang dibuka diberi border aksen dan `aria-current="page"` pada <Link>-nya
 * (bukan pada <li>); href disaring `ruteHidup()`.
 * Seluruh teks dari `pembanding` (content/copy/pembanding.ts).
 */
export function BlokPembanding({
  pembanding,
  slugAktif,
  idJudul,
  latar,
}: {
  pembanding: PembandingCopy;
  slugAktif: SlugProduk;
  idJudul: string;
  latar: "bg" | "surface";
}) {
  return (
    <SectionHalaman idJudul={idJudul} latar={latar}>
      <KepalaSection kepala={pembanding.kepala} idJudul={idJudul} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {pembanding.pilihan.map((pilihan, i) => {
          const aktif = pilihan.tautan.href === `/produk/${slugAktif}`;
          return (
            <li
              key={pilihan.judul}
              {...propsReveal(i)}
              className={kelas(
                "flex flex-col rounded-2xl border bg-surface p-6 sm:p-8",
                aktif ? "border-accent shadow-lg shadow-accent/10" : "border-line",
              )}
            >
              <h3 className="font-display text-xl font-bold text-ink">{pilihan.judul}</h3>
              <p className="mt-3 text-sm text-ink-2">{pilihan.ringkas}</p>
              <DaftarTanda item={pilihan.butir} className="mt-6 flex-1 border-t border-line pt-6" />
              {ruteHidup(pilihan.tautan.href) ? (
                <Link
                  href={pilihan.tautan.href}
                  aria-current={aktif ? "page" : undefined}
                  className={kelas(tautanTeks, fokusRing, "mt-8 w-fit text-sm font-semibold")}
                >
                  {pilihan.tautan.label}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ul>
    </SectionHalaman>
  );
}
