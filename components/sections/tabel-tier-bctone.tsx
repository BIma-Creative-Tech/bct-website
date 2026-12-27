import { Eyebrow } from "@/components/eyebrow";
import { Icon } from "@/components/icon";
import { JudulSorot } from "@/components/judul-sorot";
import type { BctoneSorotCopy } from "@/content/copy";
import { produk, tierBctone } from "@/content/site";
import { kelas } from "@/components/styles";
import { WaButton } from "@/components/wa-button";
import { kelasParagrafSection } from "./kelas-section";

/**
 * Tabel perbandingan tier BCTOne (UMKM / Bisnis / Enterprise), TANPA harga (G-64).
 *
 * Nama, deskripsi, dan pesan WhatsApp tier dari `produk[]` (slug "bctone"); baris tabel dari
 * `tierBctone` (content/site.ts); teks label dari `copy` (content/copy/bctone.ts).
 * Sel "ya" = centang, "tidak" = garis; teks lain apa adanya.
 *
 * md ke atas: <table> semantik. Di bawah md: kartu bertumpuk per tier. Salah satunya selalu
 * `display: none` (`hidden`), jadi pembaca layar hanya menerima satu versi.
 */

const lini = produk.find((item) => item.slug === "bctone");
const tier = lini?.paket ?? [];

type LabelSel = Pick<BctoneSorotCopy["tier"], "labelPengembangan" | "labelYa" | "labelTidak">;

function Sel({ nilai, pengembangan, label }: { nilai: string; pengembangan?: boolean; label: LabelSel }) {
  if (pengembangan) return <Lencana>{label.labelPengembangan}</Lencana>;
  if (nilai === "ya") {
    return (
      <>
        <Icon name="tick-circle" size={20} className="text-accent" />
        <span className="sr-only">{label.labelYa}</span>
      </>
    );
  }
  if (nilai === "tidak") {
    return (
      <>
        <span aria-hidden="true" className="text-muted">
          –
        </span>
        <span className="sr-only">{label.labelTidak}</span>
      </>
    );
  }
  return <>{nilai}</>;
}

function Lencana({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full border border-line bg-accent-soft px-3 py-1 text-xs font-semibold text-ink">
      {children}
    </span>
  );
}

/**
 * `levelJudul`: tingkat judul kartu tier di bawah md. Default h3 (di bawah <h2> blok paket);
 * /pricing mengirim "h4" karena kartu BCTOne sudah memakai <h3>.
 * `tampilKepala`: render `copy.kepala` (eyebrow + judul + teks) di atas baris trial. Halaman
 * produk tidak memakainya karena sudah punya kepala blok paket sendiri. Judulnya memakai
 * `levelJudul` supaya urutan heading tetap turun satu tingkat.
 */
export function TabelTierBctone({
  copy,
  levelJudul = "h3",
  tampilKepala = false,
}: {
  copy: BctoneSorotCopy["tier"];
  levelJudul?: "h3" | "h4";
  tampilKepala?: boolean;
}) {
  if (tier.length === 0) return null;
  const Judul = levelJudul;
  const namaLini = lini?.nama ?? "";

  return (
    <div className="mt-8">
      {tampilKepala ? (
        <div className="mb-6">
          <Eyebrow>{copy.kepala.eyebrow}</Eyebrow>
          <Judul className="font-display text-2xl font-extrabold text-ink">
            <JudulSorot judul={copy.kepala.judul} sorot={copy.kepala.sorot} />
          </Judul>
          {copy.kepala.teks ? <p className={kelasParagrafSection}>{copy.kepala.teks}</p> : null}
        </div>
      ) : null}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface-2 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-ink">{copy.trial.judul}</p>
          <p className="mt-1 max-w-[60ch] text-sm text-ink-2">{copy.trial.teks}</p>
        </div>
        <WaButton pesan={copy.trial.cta.pesan} className="shrink-0">
          {copy.trial.cta.label}
        </WaButton>
      </div>

      {/* md ke atas: tabel semantik */}
      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{copy.kepala.judul}</caption>
          <thead>
            <tr className="border-b border-line align-bottom">
              <th scope="col" className="w-1/4 py-4 pr-4 text-xs font-semibold tracking-wide text-muted uppercase">
                {copy.labelFitur}
              </th>
              {tier.map((paket) => (
                <th key={paket.nama} scope="col" className="px-4 py-4 align-bottom">
                  <span className="block font-display text-lg font-bold text-ink">{paket.nama}</span>
                  <span className="mt-1 block text-sm font-normal text-ink-2">{paket.deskripsi}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tierBctone.map((baris) => (
              <tr key={baris.label} className="border-b border-line">
                <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                  {baris.label}
                </th>
                {baris.nilai.map((nilai, i) => (
                  <td key={tier[i]?.nama ?? i} className="px-4 py-3 text-ink-2">
                    <Sel nilai={nilai} pengembangan={baris.pengembangan} label={copy} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td aria-hidden="true" />
              {tier.map((paket) => (
                <td key={paket.nama} className="px-4 py-5">
                  <WaButton pesan={paket.ctaPesan} ariaLabel={`${copy.labelKonsultasi}: ${namaLini} ${paket.nama}`}>
                    {copy.labelKonsultasi}
                  </WaButton>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Di bawah md: kartu per tier */}
      <ul className="mt-6 space-y-4 md:hidden">
        {tier.map((paket, i) => (
          <li key={paket.nama} className="rounded-2xl border border-line bg-surface p-6">
            <Judul className="font-display text-xl font-bold text-ink">{paket.nama}</Judul>
            <p className="mt-2 text-sm text-ink-2">{paket.deskripsi}</p>
            <dl className="mt-5 divide-y divide-line border-t border-line">
              {tierBctone.map((baris) => (
                <div key={baris.label} className={kelas("flex items-center justify-between gap-4 py-3 text-sm")}>
                  <dt className="text-ink">{baris.label}</dt>
                  <dd className="flex items-center text-right text-ink-2">
                    <Sel nilai={baris.nilai[i] ?? ""} pengembangan={baris.pengembangan} label={copy} />
                  </dd>
                </div>
              ))}
            </dl>
            <WaButton
              pesan={paket.ctaPesan}
              ariaLabel={`${copy.labelKonsultasi}: ${namaLini} ${paket.nama}`}
              className="mt-6 w-full"
            >
              {copy.labelKonsultasi}
            </WaButton>
          </li>
        ))}
      </ul>
    </div>
  );
}
