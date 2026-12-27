import { PanelGelap, SkemaOdoo } from "@/components/ilustrasi-beranda";
import { JudulSorot } from "@/components/judul-sorot";
import { propsReveal } from "@/components/reveal";
import { klien, type Klien } from "@/content/site";
import { LogoKlien } from "./logo-klien";
import type { Proyek } from "@/content/copy";

/**
 * Grid kartu proyek: dipakai beranda ("Selected work") dan /work. Logo tampil di latar
 * terang apa adanya — logo klien tidak diwarnai ulang. Tanpa logo → skema modul.
 */
export function DaftarProyek({ item }: { item: readonly Proyek[] }) {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
      {item.map((p, i) => {
        const data: Klien | undefined = p.klien ? klien[p.klien] : undefined;
        return (
          <li
            key={p.slug}
            {...propsReveal(i)}
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            {data ? (
              <div className="flex h-52 items-center justify-center bg-ink p-8">
                <LogoKlien klien={data} className="max-h-28 max-w-56" />
              </div>
            ) : (
              <PanelGelap className="h-52">
                <SkemaOdoo />
              </PanelGelap>
            )}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{p.label}</p>
              <h3 className="mt-4 text-2xl font-normal text-balance text-ink">
                <JudulSorot judul={p.judul} sorot={p.sorot} />
              </h3>
              <p className="mt-3 text-sm text-ink-2">{p.ringkas}</p>
              <p className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-6">
                {p.periode ? <span className="text-xl font-bold text-accent">{p.periode}</span> : null}
                <span className="text-sm text-ink-2">{p.jenis}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
