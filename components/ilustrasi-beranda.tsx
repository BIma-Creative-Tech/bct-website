import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { AnimatedBeam } from "@/components/ui-21st/animated-beam";
import { OrbitingCircles } from "@/components/ui-21st/orbiting-circles";
import type { SlugProduk } from "@/content/site";
import { Icon, type IconName } from "./icon";
import { fokusRing, kelas } from "./styles";

/**
 * Ilustrasi SVG (G-66), server component, warna hanya dari token. BCT belum punya foto
 * layanan yang boleh terbit, jadi bidang gambar diisi skema — tanpa angka atau data karangan.
 */
export function PanelGelap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={kelas(
        "relative isolate overflow-hidden bg-bg bg-[radial-gradient(circle_at_70%_15%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_65%)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

const kelasSvg = "absolute inset-0 h-full w-full";

function SkemaInsight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={kelasSvg}>
      <rect x="44" y="40" width="190" height="34" rx="17" className="fill-surface-2 stroke-line" />
      <rect x="62" y="53" width="120" height="8" rx="4" className="fill-ink-2" />
      <circle cx="216" cy="57" r="8" className="fill-accent" />
      <rect x="84" y="94" width="272" height="168" rx="14" className="fill-surface stroke-line" />
      <rect x="104" y="112" width="84" height="8" rx="4" className="fill-muted" />
      {[134, 170, 206].map((y) => (
        <line key={y} x1="104" x2="336" y1={y} y2={y} className="stroke-line" />
      ))}
      {[46, 66, 54, 84, 74, 104].map((t, i) => (
        <rect
          key={i}
          x={108 + i * 38}
          y={242 - t}
          width="22"
          height={t}
          rx="4"
          className={i === 5 ? "fill-accent" : "fill-accent/35"}
        />
      ))}
      <polyline
        points="119,182 157,166 195,172 233,146 271,152 309,126"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink"
      />
    </svg>
  );
}

export function SkemaOdoo() {
  const modul = [
    [70, 54],
    [262, 40],
    [300, 166],
    [212, 218],
    [48, 186],
  ] as const;
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={kelasSvg}>
      {modul.map(([x, y]) => (
        <line key={x} x1={x + 34} y1={y + 25} x2="196" y2="142" strokeDasharray="4 6" className="stroke-accent/60" />
      ))}
      {modul.map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="68" height="50" rx="10" className="fill-surface stroke-line" />
          <circle cx={x + 16} cy={y + 17} r="5" className="fill-accent" />
          <rect x={x + 27} y={y + 14} width="28" height="6" rx="3" className="fill-ink-2" />
          <rect x={x + 11} y={y + 31} width="44" height="5" rx="2.5" className="fill-muted" />
        </g>
      ))}
      <circle cx="196" cy="142" r="46" className="fill-accent/15" />
      <circle cx="196" cy="142" r="32" className="fill-accent" />
      <path
        d="M182 134c0-9 28-9 28 0v17c0 9-28 9-28 0zM182 134c0 9 28 9 28 0M182 142.5c0 9 28 9 28 0"
        fill="none"
        strokeWidth="2.5"
        className="stroke-bg"
      />
    </svg>
  );
}

function SkemaWeb() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={kelasSvg}>
      <rect x="40" y="48" width="270" height="190" rx="14" className="fill-surface stroke-line" />
      <line x1="40" x2="310" y1="76" y2="76" className="stroke-line" />
      {[58, 72, 86].map((x, i) => (
        <circle key={x} cx={x} cy="62" r="4" className={i ? "fill-muted" : "fill-accent"} />
      ))}
      <rect x="60" y="98" width="130" height="12" rx="6" className="fill-ink" />
      <rect x="60" y="118" width="96" height="12" rx="6" className="fill-accent" />
      <rect x="60" y="144" width="150" height="6" rx="3" className="fill-muted" />
      <rect x="60" y="172" width="60" height="18" rx="9" className="fill-accent" />
      <rect x="60" y="206" width="230" height="16" rx="6" className="fill-surface-2" />
      <rect x="264" y="96" width="92" height="168" rx="16" className="fill-surface-2 stroke-muted" />
      <rect x="276" y="118" width="52" height="20" rx="8" className="fill-bg" />
      <rect x="292" y="146" width="52" height="20" rx="8" className="fill-accent" />
      <rect x="276" y="174" width="60" height="28" rx="8" className="fill-bg" />
      <rect x="276" y="236" width="68" height="14" rx="7" className="fill-bg" />
    </svg>
  );
}

function SkemaLayananIt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={kelasSvg}>
      {[62, 122, 182].map((y, i) => (
        <g key={y}>
          <rect x="70" y={y} width="196" height="48" rx="10" className="fill-surface stroke-line" />
          <circle cx="94" cy={y + 24} r="6" className={i === 1 ? "fill-accent" : "fill-muted"} />
          <rect x="114" y={y + 15} width="72" height="6" rx="3" className="fill-ink-2" />
          <rect x="114" y={y + 28} width="112" height="5" rx="2.5" className="fill-muted" />
        </g>
      ))}
      <path d="M286 92l48 17v42c0 33-22 52-48 63-26-11-48-30-48-63v-42z" className="fill-accent" />
      <path
        d="M265 152l15 15 28-30"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink"
      />
    </svg>
  );
}

/** `Record<SlugProduk, …>`: produk baru tanpa ilustrasi = build gagal. */
const SKEMA: Record<SlugProduk, () => ReactNode> = {
  bctone: SkemaOdoo,
  "bct-insight": SkemaInsight,
  odoo: SkemaOdoo,
  "web-apps": SkemaWeb,
};

/** Skema layanan. Tanpa `slug` = layanan IT umum (belum punya halaman produk). */
export function IlustrasiLayanan({ slug, className }: { slug?: SlugProduk; className?: string }) {
  const Skema = slug ? SKEMA[slug] : SkemaLayananIt;
  return (
    <PanelGelap className={className}>
      <Skema />
    </PanelGelap>
  );
}

/** Ukuran dalam cqmin (persen dari sisi terpendek panel). */
const ORBIT = 38;
const SIMPUL = 19;
const LOGO = 19;

/** Modul mengorbit logo BCT: garis cahaya ke pusat dan antar modul ikut berputar bersamanya. */
export function IlustrasiAlur({
  simpul,
  keterangan,
  jeda,
}: {
  simpul: readonly { nama: string; ikon: IconName }[];
  keterangan: string;
  jeda: string;
}) {
  const langkah = 360 / simpul.length;
  const garis = simpul.map(({ nama }, i) => {
    const sudut = langkah * i - 90;
    return (
      <Fragment key={nama}>
        {/* Modul → logo. */}
        <AnimatedBeam
          transform={`rotate(${sudut}deg) translateX(${ORBIT}cqmin) rotate(180deg)`}
          panjang={ORBIT - LOGO}
          tunda={i * 0.6}
        />
        {/* Modul → modul berikutnya (tali busur orbit). */}
        <AnimatedBeam
          transform={`rotate(${sudut}deg) translateX(${ORBIT}cqmin) rotate(${90 + langkah / 2}deg)`}
          panjang={2 * ORBIT * Math.sin((langkah * Math.PI) / 360)}
          durasi={4}
          tunda={i * 0.8}
        />
      </Fragment>
    );
  });

  return (
    <figure className="group">
      <PanelGelap className="aspect-square rounded-2xl border border-line sm:aspect-[6/5]">
        <div className="absolute inset-0 [container-type:size]">
          <OrbitingCircles radius={ORBIT} ukuran={SIMPUL} garis={garis}>
            {simpul.map(({ nama, ikon }) => (
              <div
                key={nama}
                className="flex size-full flex-col items-center justify-center gap-1 rounded-full border border-accent/50 bg-surface text-[clamp(0.625rem,2.4cqmin,0.875rem)] font-semibold text-ink shadow-lg shadow-accent/20"
              >
                <Icon name={ikon} size={24} className="text-accent" />
                {nama}
              </div>
            ))}
          </OrbitingCircles>
          <Image
            src="/brand/logo-bct-terang.png"
            alt=""
            width={420}
            height={391}
            className="absolute top-1/2 left-1/2 w-[34cqmin] -translate-1/2"
          />
        </div>
      </PanelGelap>
      <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-1 text-sm text-ink-2">
        <span className="max-w-[48ch]">{keterangan}</span>
        {/* Gerak tanpa akhir wajib bisa dihentikan (WCAG 2.2.2); CSS murni lewat `group-has-checked:`. */}
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 motion-reduce:hidden sm:min-h-0">
          <input type="checkbox" className={kelas("size-4 accent-accent-isi", fokusRing)} />
          {jeda}
        </label>
      </figcaption>
    </figure>
  );
}
