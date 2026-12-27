import type { ReactNode } from "react";
import { kelas } from "./styles";

/**
 * Eyebrow sesuai design system BCT: uppercase + letter-spacing,
 * dengan titik accent di kiri (G-67) (lihat CLAUDE.md > Design system).
 * Teksnya selalu datang dari content/copy/*.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={kelas(
        "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-ink-2",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/20" />
      <span>{children}</span>
    </p>
  );
}
