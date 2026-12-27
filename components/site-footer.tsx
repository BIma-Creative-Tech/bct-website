import Image from "next/image";
import Link from "next/link";
import { footer, navCta } from "@/content/copy";
import { saringTautan } from "@/content/rute";
import { narahubung, site, waLink } from "@/content/site";
import { Icon } from "./icon";
import { JudulSorot } from "./judul-sorot";
import { fokusRing, kelas, wadah } from "./styles";

/**
 * Footer situs (server component).
 *
 * CATATAN TAUTAN (W2-12): footer memakai penyaring yang SAMA dengan nav dan
 * halaman — `saringTautan()` dari content/rute.ts. Hanya rute yang terdaftar
 * hidup di sana yang ditautkan; /insight (W2-06) menyala
 * sendiri begitu path-nya ditambahkan di berkas itu. Data footer tetap utuh di
 * content/copy/umum.ts — jangan menghapus item dari copy.
 *
 * KEAMANAN: `site.email` TIDAK pernah dirender sebagai teks (alamat pribadi owner).
 * Nama dan nomor `narahubung` memang tayang publik (keputusan owner, G-61).
 */

/**
 * Grup yang seluruh tautannya menuju rute mati DIBUANG, bukan dirender sebagai
 * judul tanpa isi. Per 2026-08-26 tidak ada grup yang jatuh ke kondisi itu
 * (grup "Perusahaan" menyisakan Tentang, Harga, Kontak); penjagaannya dipasang
 * supaya penyaringan tidak pernah meninggalkan <h2> kosong di kemudian hari.
 */
const grupFooter = footer.grup
  .map((grup) => ({ judul: grup.judul, item: saringTautan(grup.item) }))
  .filter((grup) => grup.item.length > 0);

export function SiteFooter() {
  // Server component: dievaluasi saat build/render server, jadi tidak ada
  // perbedaan nilai antara HTML server dan hidrasi klien (hydration mismatch).
  const tahun = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-dalam">
      {/* pb ekstra = ruang aman supaya tombol WA mengambang (fixed, tinggi 56px +
          jarak 20px dari tepi bawah) tidak pernah menutupi baris terakhir footer. */}
      <div className={kelas(wadah, "pt-16 pb-28 sm:pt-20")}>
        {/* Kalimat besar + tombol WA bundar (G-66). <p>, bukan heading: bukan judul section. */}
        <div className="flex flex-col gap-8 border-b border-line pb-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[16ch] font-display text-4xl leading-[1.05] font-normal tracking-tight text-balance text-ink sm:text-5xl lg:text-7xl">
            <JudulSorot judul={footer.ajakan.judul} sorot={footer.ajakan.sorot} />
          </p>
          <a
            href={waLink(navCta.pesan)}
            target="_blank"
            rel="noopener noreferrer"
            aria-haspopup="dialog"
            className={kelas(
              "flex size-36 shrink-0 flex-col items-center justify-center gap-2 rounded-full bg-accent-isi text-center text-sm font-semibold text-ink hover:bg-ink hover:text-bg motion-safe:transition motion-safe:duration-300 motion-safe:hover:scale-105",
              fokusRing,
            )}
          >
            <Icon name="messages-2" size={24} />
            <span className="max-w-[10ch]">{navCta.label}</span>
          </a>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,1.5fr)_repeat(2,minmax(0,1fr))]">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-ink">
              <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />
              {site.name}
            </p>
            <p className="mt-4 max-w-[52ch] text-sm text-ink-2">{footer.ringkas}</p>
            <ul className="mt-5 text-sm">
              {narahubung.map((orang) => (
                <li key={orang.nomor}>
                  <a
                    href={waLink(navCta.pesan, orang.nomor)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-langsung=""
                    className={kelas(
                      "inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-lg text-ink-2 hover:text-accent motion-safe:transition-colors",
                      fokusRing,
                    )}
                  >
                    <span className="font-semibold text-ink">{orang.nama}</span>
                    {orang.nomor}
                  </a>
                </li>
              ))}
            </ul>
            {/* `site.location` boleh dikosongkan owner — jangan render <p> kosong. */}
            {site.location ? (
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {site.location}
              </p>
            ) : null}
          </div>

          {grupFooter.map((grup, indeks) => {
            const idJudul = `footer-grup-${indeks}`;
            return (
              <nav key={grup.judul} aria-labelledby={idJudul}>
                <h2
                  id={idJudul}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  {grup.judul}
                </h2>
                <ul className="mt-3">
                  {grup.item.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={kelas(
                          "inline-flex min-h-11 items-center rounded-sm text-sm text-ink-2 hover:text-accent motion-safe:transition-colors",
                          fokusRing,
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <Image src="/brand/logo-bct-terang.png" alt="" width={420} height={391} className="size-20 self-start object-contain" />
          {/* Disusun komponen: label + © + tahun + nama dari content/site.ts. */}
          <p>
            {footer.labelHakCipta} © {tahun} {site.name}
          </p>
          <p className="max-w-[65ch]">{footer.catatanHarga}</p>
        </div>
      </div>
    </footer>
  );
}
