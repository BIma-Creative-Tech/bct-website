"use client";

import { useEffect, useRef, useState } from "react";
import type { PilihKontakCopy } from "@/content/copy";
import { Icon } from "./icon";
import { fokusRing, kelas } from "./styles";

type Orang = { nama: string; nomor: string; wa: string };

/** Tautan WhatsApp umum; tautan milik satu orang ditandai `data-wa-langsung`. */
const TAUTAN_UMUM = 'a[href^="https://wa.me/"]:not([data-wa-langsung])';

/**
 * Pilihan narahubung untuk SEMUA tombol WhatsApp umum (G-62). Dipasang sekali di root layout
 * dan menangkap klik lewat delegasi, jadi tombol baru yang memakai `waLink(pesan)` otomatis ikut.
 * Pesan prefill tombol yang ditekan dipertahankan; hanya nomornya yang diganti.
 *
 * Tanpa JavaScript, atau saat dibuka di tab baru (Ctrl/Cmd/klik tengah), tautannya tetap
 * bekerja dan menuju nomor utama. Data orang datang lewat props dari server: berkas ini tidak
 * mengimpor content/site.ts agar isinya tidak ikut ke bundel klien.
 */
export function PilihKontakWa({ orang, copy }: { orang: Orang[]; copy: PilihKontakCopy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tautan, setTautan] = useState("");

  useEffect(() => {
    function saatKlik(e: MouseEvent) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>(TAUTAN_UMUM) : null;
      if (!a || !dialog.current) return;
      e.preventDefault();
      setTautan(a.href);
      if (!dialog.current.open) dialog.current.showModal();
    }
    document.addEventListener("click", saatKlik, true);
    return () => document.removeEventListener("click", saatKlik, true);
  }, []);

  const tutup = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="judul-pilih-kontak"
      // Klik pada <dialog> sendiri = klik di backdrop (isinya dibungkus <div>).
      onClick={(e) => {
        if (e.target === e.currentTarget) tutup();
      }}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-bg-dalam/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="judul-pilih-kontak" className="text-2xl font-normal">
            {copy.judul}
          </h2>
          <button
            type="button"
            onClick={tutup}
            aria-label={copy.tutup}
            className={kelas(
              "-mt-2 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-2 hover:text-ink",
              fokusRing,
            )}
          >
            <Icon name="close-circle" size={24} />
          </button>
        </div>
        <p className="mt-2 text-sm text-ink-2">{copy.teks}</p>
        <ul className="mt-6 grid gap-3">
          {orang.map((o) => (
            <li key={o.wa}>
              <a
                href={tautan.replace(/wa\.me\/\d+/, `wa.me/${o.wa}`) || `https://wa.me/${o.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-langsung=""
                onClick={tutup}
                className={kelas(
                  "group flex items-center gap-4 rounded-xl border border-line bg-bg p-4 hover:border-accent motion-safe:transition-colors",
                  fokusRing,
                )}
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-isi">
                  <Icon name="messages-2" size={20} />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{o.nama}</span>
                  <span className="block text-sm text-ink-2">{o.nomor}</span>
                </span>
                <Icon name="arrow-right-01" size={18} className="text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
