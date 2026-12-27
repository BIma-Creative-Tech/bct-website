import { describe, expect, it } from "vitest";
import { bctone, bctoneSorot, pembandingBctoneOdoo } from "../../content/copy";
import { industriBctone, produk, tierBctone } from "../../content/site";

const lini = produk.find((p) => p.slug === "bctone");

describe("data BCTOne", () => {
  it("produk BCTOne ada dan punya tiga paket", () => {
    expect(lini?.paket).toHaveLength(3);
  });

  it("tiap baris tier punya nilai sebanyak paket", () => {
    for (const baris of tierBctone) expect(baris.nilai).toHaveLength(lini?.paket.length ?? -1);
  });

  it("ada 11 industri", () => {
    expect(industriBctone).toHaveLength(11);
  });

  it("tidak memuat angka harga (Rp)", () => {
    expect(JSON.stringify({ tierBctone, lini, bctone, bctoneSorot, pembandingBctoneOdoo })).not.toMatch(/Rp/);
  });
});
