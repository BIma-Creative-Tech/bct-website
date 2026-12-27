/**
 * Orbiting Circles — Magic UI: https://magicui.design/docs/components/orbiting-circles (MIT).
 * Sumber: registry https://magicui.design/r/orbiting-circles.json, disalin 2026-12-27 (G-60).
 *
 * Adaptasi BCT: upstream memutar tiap lingkaran sendiri. Di sini satu lapisan (`rotor`) yang
 * berputar dan isi tiap lingkaran diputar balik agar tulisannya tegak — supaya <AnimatedBeam>
 * di `garis` ikut berputar dan selalu menempel. Satuan `cqmin` menggantikan px (ikut ukuran
 * panel). Hanya `transform` yang dianimasikan, di balik `motion-safe:`. Induknya wajib
 * `[container-type:size]`. Jeda: checkbox tercentang di dalam leluhur ber-kelas `group`.
 */
import { Children, type CSSProperties, type ReactNode } from "react";
import { kelas } from "@/components/styles";

const jeda = "group-has-checked:[animation-play-state:paused]";

export function OrbitingCircles({
  children,
  garis,
  radius,
  ukuran,
  durasi = 40,
}: {
  children: ReactNode;
  /** Garis penghubung, digambar di bawah lingkaran. */
  garis?: ReactNode;
  /** Jari-jari orbit dan diameter lingkaran, dalam cqmin. */
  radius: number;
  ukuran: number;
  /** Detik per putaran. */
  durasi?: number;
}) {
  const jumlah = Children.count(children);
  const gerak: CSSProperties = { animationDuration: `${durasi}s` };
  return (
    <div style={gerak} className={kelas("absolute inset-0 motion-safe:animate-orbit", jeda)}>
      <div
        aria-hidden="true"
        style={{ width: `${radius * 2}cqmin`, height: `${radius * 2}cqmin` }}
        className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-line"
      />
      {garis}
      <ul>
        {Children.map(children, (child, i) => {
          const sudut = (360 / jumlah) * i - 90;
          return (
            <li
              style={{
                width: `${ukuran}cqmin`,
                height: `${ukuran}cqmin`,
                transform: `translate(-50%, -50%) rotate(${sudut}deg) translateX(${radius}cqmin) rotate(${-sudut}deg)`,
              }}
              className="absolute top-1/2 left-1/2"
            >
              <div
                style={gerak}
                className={kelas("size-full motion-safe:animate-orbit motion-safe:[animation-direction:reverse]", jeda)}
              >
                {child}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
