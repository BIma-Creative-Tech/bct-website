import Image from "next/image";
import { kelas } from "@/components/styles";
import type { Klien } from "@/content/site";

/** Logo klien di atas petak terang. Logo berupa lambang saja ditemani nama kliennya. */
export function LogoKlien({ klien, className }: { klien: Klien; className?: string }) {
  const gambar = (
    <Image
      src={klien.logo.src}
      alt={klien.lambang ? "" : klien.nama}
      width={klien.logo.lebar}
      height={klien.logo.tinggi}
      className={kelas("object-contain", klien.lambang ? "size-14 sm:size-16" : kelas("w-auto", className))}
    />
  );
  if (!klien.lambang) return gambar;
  return (
    <span className="flex flex-col items-center gap-2 text-center text-sm leading-tight font-bold text-balance text-bg sm:text-base">
      {gambar}
      {klien.nama}
    </span>
  );
}
