import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AngkaStatistik } from "@/components/angka-statistik";
import { BlobLatar } from "@/components/blob-latar";
import { CahayaKursor } from "@/components/cahaya-kursor";
import { Eyebrow } from "@/components/eyebrow";
import { HeroAnimator } from "@/components/hero-animator";
import { Icon } from "@/components/icon";
import { IlustrasiAlur, IlustrasiLayanan } from "@/components/ilustrasi-beranda";
import { JudulSorot } from "@/components/judul-sorot";
import { LinkButton } from "@/components/link-button";
import { propsReveal } from "@/components/reveal";
import { BlokCtaPenutup, DaftarProyek, KartuBctone, KepalaDuaKolom, LogoKlien } from "@/components/sections";
import { fokusRing, kartuInteraktif, kelas, wadah } from "@/components/styles";
import { AnimatedGridPattern } from "@/components/ui-21st/animated-grid-pattern";
import { WaButton } from "@/components/wa-button";
import { beranda, bctoneSorot, proyek } from "@/content/copy";
import { tautanHidup } from "@/content/rute";
import { klien, labelHarga, site, statistik, waLink, type Klien } from "@/content/site";

/**
 * Beranda. Urutan section mengikuti gch.co.id (G-67, permintaan owner 2026-12-27): hero →
 * angka → services → selected work → layanan unggulan → clients → CTA.
 *
 * Seluruh teks dari content/copy/beranda.ts; angka, harga, klien, dan nomor WhatsApp dari
 * content/site.ts; proyek dari content/copy/studi-kasus.ts. Tidak ada angka harga, nomor WA,
 * atau email yang ditulis di file ini.
 */
export const metadata: Metadata = {
  // `title.template` di app/layout.tsx HANYA berlaku untuk segmen anak, bukan
  // untuk page.tsx yang berada di segmen root yang sama dengan layout itu.
  // Karena itu sufiks merek disusun eksplisit di sini lewat `absolute`, supaya
  // pola judul "X — <nama merek>" tetap terbit di beranda.
  title: { absolute: `${beranda.meta.title} — ${site.name}` },
  description: beranda.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${beranda.meta.title} — ${site.name}`,
    description: beranda.meta.description,
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: site.name,
    // `images` sengaja TIDAK disetel: gambarnya datang dari app/opengraph-image.tsx
    // (konvensi berkas Next), dan Next hanya menyisipkannya bila key `images`
    // tidak ada di sini. Alasan lengkap + rujukan baris kode Next ada di
    // components/sections/metadata-halaman.ts.
  },
};

const tautanTentang = tautanHidup(beranda.angka.tautan);
const tautanProyek = tautanHidup(beranda.proyek.tautan);
const proyekPilihan = beranda.proyek.pilihan.flatMap((slug) => proyek.filter((p) => p.slug === slug));

const kelasSection = kelas(wadah, "py-16 sm:py-24");

/** Sel grid 3 kolom di lg: lebar + sempit, lalu sempit + lebar (gambar di kanan). */
const SEL_BIASA = { li: "", kartu: "", gambar: "", isi: "" };
const SEL_LAYANAN = [
  { li: "lg:col-span-2", kartu: "lg:flex-row", gambar: "lg:h-auto lg:w-1/2", isi: "lg:w-1/2" },
  SEL_BIASA,
  SEL_BIASA,
  { li: "lg:col-span-2", kartu: "lg:flex-row-reverse", gambar: "lg:h-auto lg:w-1/2", isi: "lg:w-1/2" },
];

/** Pembungkus kartu layanan: tautan internal, atau WhatsApp bila layanan belum punya halaman. */
function TautanLayanan({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" className={className}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ----------
          Foto developer (Unsplash, Arif Riyanto — lihat ADR 2026-09-24) selayar penuh, isi
          di kiri bawah. `-mt-20` = tinggi header tanpa garisnya (G-65) agar foto
          naik ke belakang header yang tembus di puncak halaman (`.header-beranda`).
          Intro (G-38): <HeroAnimator> — teks TIDAK pernah disembunyikan (LCP = paint pertama). */}
      <section
        aria-labelledby="judul-hero"
        className="relative isolate -mt-20 flex min-h-svh flex-col overflow-hidden bg-bg"
      >
        <Image
          src="/hero/beranda-developer.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-[70%_45%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-selubung-rata lg:bg-selubung-foto" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_15%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_55%)]"
        />
        <AnimatedGridPattern
          numSquares={20}
          maxOpacity={0.18}
          duration={3}
          animateMedia="(min-width: 768px)"
          className="-z-10 opacity-50 mask-[radial-gradient(640px_circle_at_85%_35%,white,transparent)]"
        />
        <CahayaKursor />

        <HeroAnimator className={kelas(wadah, "mt-auto pt-32 pb-16 sm:pb-20")}>
          <div data-hero-init="lift" className="max-w-[60ch]">
            {/* Lokasi hanya disambung bila diisi — `site.location` boleh kosong. */}
            <Eyebrow>{[beranda.hero.eyebrow, site.location].filter(Boolean).join(" · ")}</Eyebrow>
          </div>
          <h1
            id="judul-hero"
            data-hero-init="lift"
            className="mt-6 max-w-[18ch] text-4xl leading-[1.05] font-normal tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            <JudulSorot judul={beranda.hero.judul} sorot={beranda.hero.sorot} />
          </h1>
          <p data-hero-init="lift" className="mt-6 max-w-[58ch] text-base text-ink-2 sm:text-lg">
            {beranda.hero.teks}
          </p>
          <div data-hero-init="lift" className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WaButton pesan={beranda.hero.primer.pesan} panah>
              {beranda.hero.primer.label}
            </WaButton>
            <LinkButton href={beranda.hero.sekunder.href}>{beranda.hero.sekunder.label}</LinkButton>
          </div>
        </HeroAnimator>
      </section>

      {/* ---------- Angka ---------- dari `statistik[]` (content/site.ts), Number Ticker. */}
      <section aria-labelledby="judul-angka" className="border-b border-line bg-surface">
        <div className={kelas(kelasSection, "grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-24")}>
          <div>
            <Eyebrow>{beranda.angka.kepala.eyebrow}</Eyebrow>
            <h2 id="judul-angka" className="mt-5 max-w-[18ch] text-3xl font-normal sm:text-4xl lg:text-5xl">
              <JudulSorot judul={beranda.angka.kepala.judul} sorot={beranda.angka.kepala.sorot} />
            </h2>
            <p className="mt-5 max-w-[52ch] text-ink-2">{beranda.angka.kepala.teks}</p>
            {tautanTentang ? (
              <Link
                href={tautanTentang.href}
                className={kelas(
                  "mt-4 inline-flex min-h-11 items-center gap-3 rounded-sm font-semibold text-ink hover:text-accent motion-safe:transition-colors",
                  fokusRing,
                )}
              >
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
                {tautanTentang.label}
              </Link>
            ) : null}
          </div>

          <dl className="self-center border-b border-line">
            {statistik.map((item, i) => (
              <div
                key={item.kunci}
                {...propsReveal(i)}
                className="flex items-center justify-between gap-6 border-t border-line py-6 sm:py-8"
              >
                <dt className="font-semibold text-ink">{item.label}</dt>
                <dd className="font-display text-5xl leading-none font-normal whitespace-nowrap text-ink sm:text-7xl">
                  <AngkaStatistik
                    teks={item.angka}
                    urutan={i}
                    kelasAkhiran="align-top text-xl font-normal text-accent sm:text-3xl"
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section
        id="services"
        aria-labelledby="judul-services"
        className="relative isolate scroll-mt-20 overflow-hidden bg-surface"
      >
        <BlobLatar posisi="kanan-atas" />
        <div className={kelasSection}>
          <KepalaDuaKolom kepala={beranda.layanan.kepala} idJudul="judul-services" />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            <li className="flex md:col-span-2 lg:col-span-3">
              <KartuBctone copy={bctoneSorot.beranda} href="/produk/bctone" />
            </li>
            {beranda.layanan.item.map((item, i) => {
              const sel = SEL_LAYANAN[i] ?? SEL_BIASA;
              return (
                <li key={item.nama} {...propsReveal(i)} className={kelas("flex", sel.li)}>
                  <TautanLayanan
                    href={item.produk ? `/produk/${item.produk}` : waLink(item.wa)}
                    className={kelas(
                      "group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface",
                      sel.kartu,
                      kartuInteraktif,
                      fokusRing,
                    )}
                  >
                    <IlustrasiLayanan slug={item.produk} className={kelas("h-60 shrink-0", sel.gambar)} />
                    <div className={kelas("flex flex-1 flex-col p-6", sel.isi)}>
                      <span aria-hidden="true" className="text-xs font-bold text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-2xl font-semibold text-ink">{item.nama}</h3>
                      <p className="mt-3 max-w-[48ch] text-ink-2">{item.teks}</p>
                      <div className="mt-auto pt-8">
                        <p lang="en" className="max-w-[36ch] text-sm font-semibold text-balance text-ink">
                          {labelHarga}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent">
                          {item.aksi}
                          <Icon
                            name="arrow-right-01"
                            size={16}
                            className="text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </TautanLayanan>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Selected work ---------- */}
      <section aria-labelledby="judul-work">
        <div className={kelasSection}>
          <KepalaDuaKolom
            kepala={beranda.proyek.kepala}
            idJudul="judul-work"
            aksi={tautanProyek ? <LinkButton href={tautanProyek.href}>{tautanProyek.label}</LinkButton> : null}
          />
          <DaftarProyek item={proyekPilihan} />
        </div>
      </section>

      {/* ---------- Layanan unggulan ---------- */}
      <section
        aria-labelledby="judul-unggulan"
        className="border-y border-line bg-bg-dalam bg-[radial-gradient(circle_at_90%_10%,var(--accent-soft),transparent_45%)]"
      >
        <div className={kelasSection}>
          <KepalaDuaKolom kepala={beranda.unggulan.kepala} idJudul="judul-unggulan" />
          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
            <IlustrasiAlur {...beranda.unggulan.ilustrasi} />
            <div>
              <ol className="border-b border-line">
                {beranda.unggulan.langkah.map((langkah, i) => (
                  <li
                    key={langkah.nomor}
                    {...propsReveal(i)}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-t border-line py-6"
                  >
                    <span aria-hidden="true" className="pt-1 text-xs font-bold text-accent">
                      {langkah.nomor}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{langkah.judul}</h3>
                      <p className="mt-2 max-w-[65ch] text-sm text-ink-2">{langkah.teks}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <LinkButton href={beranda.unggulan.tautan.href} varian="primer" className="mt-8 w-full sm:w-auto">
                {beranda.unggulan.tautan.label}
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Clients ---------- logo di latar terang, tidak diwarnai ulang. */}
      <section aria-labelledby="judul-clients">
        <div className={kelasSection}>
          <KepalaDuaKolom kepala={beranda.klien.kepala} idJudul="judul-clients" />
          <ul className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-5">
            {Object.values<Klien>(klien).map((k) => (
              <li key={k.nama} className="flex h-32 items-center justify-center rounded-2xl bg-ink p-5 sm:h-36">
                <LogoKlien klien={k} className="max-h-full max-w-[min(100%,11rem)]" />
              </li>
            ))}
            <li className="flex">
              <a
                href={waLink(beranda.klien.ajakan.pesan)}
                target="_blank"
                rel="noopener noreferrer"
                aria-haspopup="dialog"
                className={kelas(
                  "flex w-full items-center justify-center rounded-2xl border border-dashed border-accent/50 p-5 text-center font-semibold text-ink hover:bg-accent-soft motion-safe:transition-colors",
                  fokusRing,
                )}
              >
                {beranda.klien.ajakan.label}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <BlokCtaPenutup cta={beranda.penutup} idJudul="judul-penutup" />
    </>
  );
}
