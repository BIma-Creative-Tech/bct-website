import Image from "next/image";
import Link from "next/link";
import { BlobLatar } from "@/components/blob-latar";
import { HeroAnimator } from "@/components/hero-animator";
import { Eyebrow } from "@/components/eyebrow";
import { JudulSorot } from "@/components/judul-sorot";
import { LinkButton } from "@/components/link-button";
import { fokusRing, kelas, wadah } from "@/components/styles";
import { AnimatedGridPattern } from "@/components/ui-21st/animated-grid-pattern";
import { WaButton } from "@/components/wa-button";
import { navUtama, type HeroCopy } from "@/content/copy";
import { tautanHidup } from "@/content/rute";
import { kelasBarisTombol } from "./kelas-section";

/**
 * Hero halaman dalam: eyebrow + <h1> + paragraf + baris tombol.
 *
 * Halaman hanya boleh punya SATU <h1>, jadi komponen ini dipakai sekali per halaman.
 * `eyebrow` menerima string jadi (mis. hasil gabungan `hero.eyebrow` dengan
 * `produk[].nama` atau `site.location`) — komponen tidak menyusun teks sendiri.
 * `catatan` opsional untuk catatan status produk (mis. `catatanStatus` pada copy).
 *
 * TAUTAN SEKUNDER (W2-12): disaring `tautanHidup()` dari content/rute.ts — sama
 * seperti <BlokCtaPenutup>. Tombol kedua tidak pernah menuju rute yang belum ada.
 */
export function HeroHalaman({
  hero,
  idJudul,
  eyebrow,
  catatan,
}: {
  hero: HeroCopy;
  idJudul: string;
  /** Default: `hero.eyebrow`. Isi bila perlu digabung dengan data content/site.ts. */
  eyebrow?: string;
  catatan?: string;
}) {
  const sekunder = tautanHidup(hero.sekunder);
  const { foto, remah } = hero;
  const [home] = navUtama;

  return (
    // Latar: blob aksen + grid "engineering" (21st.dev Animated Grid Pattern, G-39) — grid
    // statis di < 768px, kotak berkedip (CSS opacity) hanya md+ dan tanpa reduced motion.
    // Intro: <HeroAnimator> (anime.js WAAPI, saat idle) memberi gerak angkat bertahap pada
    // baris `data-hero-init="lift"`; teks TIDAK pernah disembunyikan (LCP tidak menunggu JS).
    // `relative isolate` agar latar -z-10 tetap di belakang isi.
    <section
      aria-labelledby={idJudul}
      className={kelas(
        "relative isolate overflow-hidden",
        // Foto naik ke balik header, isi duduk di bawah seperti hero beranda (G-63). Pakai -mt-20
        // (tinggi header TANPA border), jangan 81px: pada skala layar 125% border jadi 0,8px,
        // hero berada di -0,2px, dan Next menggulir ke section kedua saat pindah halaman (G-65).
        foto && "-mt-20 flex min-h-[min(100svh,52rem)] flex-col justify-end bg-bg",
      )}
    >
      {foto ? (
        <>
          <Image
            src={foto.src}
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: foto.posisi }}
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-selubung-rata lg:bg-selubung-foto" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_15%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_55%),linear-gradient(to_top,var(--bg),transparent_35%)]"
          />
        </>
      ) : (
        <BlobLatar />
      )}
      <AnimatedGridPattern
        numSquares={18}
        maxOpacity={0.12}
        duration={3}
        animateMedia="(min-width: 768px)"
        className="-z-10 opacity-60 mask-[radial-gradient(560px_circle_at_85%_20%,white,transparent)]"
      />
      <HeroAnimator className={kelas(wadah, foto ? "pt-36 pb-16 sm:pb-20" : "py-16 sm:py-24")}>
        {remah ? (
          <nav aria-label="Breadcrumb" data-hero-init="lift" className="mb-4">
            <ol className="flex items-center gap-2 text-sm text-ink-2">
              <li>
                <Link href={home.href} className={kelas("inline-flex min-h-11 items-center rounded-lg hover:text-ink", fokusRing)}>
                  {home.label}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {remah}
              </li>
            </ol>
          </nav>
        ) : null}
        <div data-hero-init="lift">
          <Eyebrow>{eyebrow ?? hero.eyebrow}</Eyebrow>
        </div>
        <h1 id={idJudul} data-hero-init="lift" className="mt-6 max-w-[20ch] text-4xl font-normal sm:text-5xl lg:text-6xl">
          <JudulSorot judul={hero.judul} sorot={hero.sorot} />
        </h1>
        <p data-hero-init="lift" className="mt-6 max-w-[65ch] text-lg text-ink-2">
          {hero.teks}
        </p>
        {catatan ? (
          <p
            data-hero-init="lift"
            className="mt-8 max-w-[65ch] rounded-xl border border-line bg-accent-soft px-5 py-4 text-sm text-ink-2"
          >
            {catatan}
          </p>
        ) : null}
        <div data-hero-init="lift" className={kelasBarisTombol}>
          <WaButton pesan={hero.primer.pesan} panah>
            {hero.primer.label}
          </WaButton>
          {sekunder ? <LinkButton href={sekunder.href}>{sekunder.label}</LinkButton> : null}
        </div>
      </HeroAnimator>
    </section>
  );
}
