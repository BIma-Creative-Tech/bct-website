import { AngkaStatistik } from "@/components/angka-statistik";
import { propsReveal } from "@/components/reveal";
import { bukti } from "@/content/site";

/**
 * Angka rekam jejak BCT di /tentang, dibaca langsung dari `bukti[]` di content/site.ts —
 * satu-satunya sumbernya. Bagian numerik memakai Number Ticker; teks lain tampil apa adanya.
 */
export function DaftarBukti() {
  return (
    <ul className="mt-10 grid gap-8 sm:grid-cols-3">
      {bukti.map((item, i) => (
        <li key={item.kunci} {...propsReveal(i)} className="border-t border-line pt-5">
          <p className="font-display text-3xl font-normal text-ink">
            <AngkaStatistik teks={item.angka} urutan={i} />
          </p>
          <p className="mt-2 text-sm text-ink-2">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}
