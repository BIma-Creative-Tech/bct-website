import type { ReactNode } from "react";
import { waLink } from "@/content/site";
import { kelas, panahTombol, tombolPrimer, tombolSekunder } from "./styles";
import { Icon } from "./icon";

/**
 * Tombol yang membuka WhatsApp. Nomor WA TIDAK pernah ditulis di komponen —
 * hanya `waLink(pesan)` dari content/site.ts (lihat CLAUDE.md > Aturan kerja no.2).
 * `pesan` = teks prefill dari content/copy/*.
 *
 * Tautan eksternal: wajib rel="noopener noreferrer" (rule react/jsx-no-target-blank
 * dinaikkan ke error di eslint.config.mjs).
 */
export function WaButton({
  pesan,
  nomor,
  children,
  varian = "primer",
  ariaLabel,
  className,
  onClick,
  panah = false,
}: {
  pesan: string;
  /** Nomor dari `narahubung` (content/site.ts); kosong = nomor utama. */
  nomor?: string;
  children: ReactNode;
  varian?: "primer" | "sekunder";
  ariaLabel?: string;
  className?: string;
  /** Opsional, hanya dipakai dari client component (mis. menutup menu mobile). */
  onClick?: () => void;
  /** Tampilkan panah dekoratif yang bergeser saat hover (CTA utama). */
  panah?: boolean;
}) {
  return (
    <a
      href={waLink(pesan, nomor)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      data-wa-langsung={nomor ? "" : undefined}
      aria-haspopup={nomor ? undefined : "dialog"}
      onClick={onClick}
      className={kelas(varian === "primer" ? tombolPrimer : tombolSekunder, className)}
    >
      {children}
      {panah ? (
        <Icon name="arrow-right-01" size={16} className={panahTombol} />
      ) : null}
    </a>
  );
}
