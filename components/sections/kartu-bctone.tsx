import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import { propsReveal } from "@/components/reveal";
import { fokusRing, kelas } from "@/components/styles";
import type { BctoneSorotCopy } from "@/content/copy";
import { tautanHidup } from "@/content/rute";
import { industriBctone } from "@/content/site";

/**
 * Kartu unggulan BCTOne selebar penuh: dipakai beranda (#services) dan /pricing.
 * Satu kolom. Teks dari `copy` (content/copy/bctone.ts), 11 industri dari `industriBctone`.
 * Logo di dalam <h3> bertugas sebagai nama (alt = copy.judul), jadi nama tidak terbaca dua kali.
 * Tautan aksi disaring `tautanHidup()` (rute mati → tidak dirender).
 * `children` dirender di bawah kartu (/pricing menaruh tabel tier di sini).
 */
export function KartuBctone({
  copy,
  href,
  children,
}: {
  copy: BctoneSorotCopy["beranda"];
  href: string;
  children?: ReactNode;
}) {
  // Tautan aksi hanya dirender bila rutenya hidup (content/rute.ts).
  const tautan = tautanHidup({ href });
  return (
    <div
      {...propsReveal(0)}
      className="w-full rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--line)_45%,var(--line))] p-px"
    >
      <div className={kelas("flex h-full flex-col rounded-[calc(1rem-1px)] border border-line bg-surface p-6 sm:p-8")}>
        <h3>
          <Image src="/brand/logo-bctone-gelap.png" alt={copy.judul} width={1481} height={850} sizes="(min-width: 640px) 160px, 125px" className="h-18 w-auto sm:h-23" />
        </h3>
        <p className="mt-4 inline-flex w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {copy.label}
        </p>
        <p className="mt-4 max-w-[60ch] text-ink-2">{copy.teks}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {industriBctone.map((nama) => (
            <li key={nama} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-ink">
              {nama}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm font-semibold text-ink">{copy.catatan}</p>
        {tautan ? (
          <Link
            href={tautan.href}
            className={kelas(
              "group mt-5 inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-ink hover:text-accent",
              fokusRing,
            )}
          >
            {copy.aksi}
            <Icon
              name="arrow-right-01"
              size={16}
              className="text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>
        ) : null}
        {children}
      </div>
    </div>
  );
}
