import type { ReactNode } from "react";
import { Eyebrow } from "@/components/eyebrow";
import { JudulSorot } from "@/components/judul-sorot";
import type { KepalaSection } from "@/content/copy";

/**
 * Kepala section dua kolom (G-66): eyebrow + <h2> di kiri, paragraf atau aksi di kanan
 * sejajar garis bawah judul. Di bawah `lg` menumpuk. Dipakai beranda.
 */
export function KepalaDuaKolom({
  kepala,
  idJudul,
  aksi,
}: {
  kepala: KepalaSection;
  idJudul: string;
  /** Tautan/tombol di kolom kanan, setelah paragraf bila ada. */
  aksi?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <div>
        <Eyebrow>{kepala.eyebrow}</Eyebrow>
        <h2 id={idJudul} className="mt-5 max-w-[24ch] text-3xl font-normal sm:text-4xl lg:text-5xl">
          <JudulSorot judul={kepala.judul} sorot={kepala.sorot} />
        </h2>
      </div>
      {kepala.teks || aksi ? (
        <div className="lg:justify-self-end">
          {kepala.teks ? <p className="max-w-[48ch] text-ink-2">{kepala.teks}</p> : null}
          {aksi}
        </div>
      ) : null}
    </div>
  );
}
