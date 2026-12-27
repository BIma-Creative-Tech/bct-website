/**
 * Animated Beam — Magic UI: https://magicui.design/docs/components/animated-beam (MIT).
 * Sumber: registry https://magicui.design/r/animated-beam.json, disalin 2026-12-27 (G-60).
 *
 * Adaptasi BCT: upstream mengukur posisi elemen lewat ref sekali per resize (garis lepas bila
 * ujungnya bergerak) dan menganimasikan atribut gradien SVG dengan Motion tiap frame. Di sini
 * garisnya elemen HTML yang dipasang dari sudut + panjang, dan cahayanya bergeser dengan
 * `transform` CSS saja — server component, tanpa JS. Reduced motion: garis diam.
 */
import { kelas } from "@/components/styles";

export function AnimatedBeam({
  transform,
  panjang,
  durasi = 3,
  tunda = 0,
}: {
  /** Transform dari pusat panel ke titik awal garis, termasuk arahnya. */
  transform: string;
  /** Panjang garis dalam cqmin. */
  panjang: number;
  durasi?: number;
  tunda?: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ width: `${panjang}cqmin`, transform }}
      className="absolute top-1/2 left-1/2 -mt-px h-0.5 origin-left overflow-hidden rounded-full bg-accent/30"
    >
      <div
        style={{ animationDuration: `${durasi}s`, animationDelay: `${-tunda}s` }}
        className={kelas(
          "h-full w-1/2 [transform:translateX(-100%)] bg-linear-to-r from-transparent via-accent to-ink motion-safe:animate-beam",
          "group-has-checked:[animation-play-state:paused]",
        )}
      />
    </div>
  );
}
