import { Eyebrow } from "@/components/eyebrow";
import { JudulSorot } from "@/components/judul-sorot";
import { LinkButton } from "@/components/link-button";
import { propsReveal } from "@/components/reveal";
import { kelas, wadah } from "@/components/styles";
import { WaButton } from "@/components/wa-button";
import type { BlokCta } from "@/content/copy";
import { tautanHidup } from "@/content/rute";

/**
 * Blok CTA penutup halaman — tujuan tunggal situs ini: memulai chat WhatsApp
 * (lihat CLAUDE.md). Tombolnya lewat <WaButton>, jadi nomor WA tetap hanya ada
 * di content/site.ts.
 *
 * Bentuk (G-66): pita selebar layar berlatar aksen lembut, teks di kiri dan tombol di kanan,
 * menempel langsung ke footer.
 *
 * TAUTAN SEKUNDER (W2-12): dilewatkan `tautanHidup()` dari content/rute.ts, jadi
 * tombol kedua hanya tayang bila rutenya sudah ada. Semua halaman yang memakai
 * blok ini (/pricing, /tentang, /kontak, ketiga /produk/*) ikut aturannya tanpa
 * perlu penjagaan sendiri — mis. `odoo.penutup.sekunder` -> /work menyala
 * otomatis begitu W2-03 mendaftarkan rutenya. Copy-nya tidak diubah.
 */
export function BlokCtaPenutup({ cta, idJudul }: { cta: BlokCta; idJudul: string }) {
  const sekunder = tautanHidup(cta.sekunder);

  return (
    <section
      aria-labelledby={idJudul}
      className="border-t border-accent/25 bg-bg bg-pita"
    >
      <div
        {...propsReveal()}
        className={kelas(wadah, "grid gap-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16")}
      >
        <div>
          <Eyebrow>{cta.eyebrow}</Eyebrow>
          <h2 id={idJudul} className="mt-5 max-w-[24ch] text-3xl font-normal sm:text-4xl lg:text-5xl">
            <JudulSorot judul={cta.judul} sorot={cta.sorot} />
          </h2>
          <p className="mt-4 max-w-[65ch] text-ink-2">{cta.teks}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <WaButton pesan={cta.primer.pesan} panah>
            {cta.primer.label}
          </WaButton>
          {sekunder ? <LinkButton href={sekunder.href}>{sekunder.label}</LinkButton> : null}
        </div>
      </div>
    </section>
  );
}
