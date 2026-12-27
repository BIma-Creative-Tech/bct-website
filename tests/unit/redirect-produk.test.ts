import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";

describe("redirects()", () => {
  it("mengalihkan /produk/bima-insight (dan sub-path, mis. opengraph-image) ke /produk/bct-insight dengan 301", async () => {
    const aturan = await nextConfig.redirects?.();
    expect(aturan).toContainEqual({
      source: "/produk/bima-insight/:path*",
      destination: "/produk/bct-insight/:path*",
      statusCode: 301,
    });
  });

  it("tidak mengalihkan alamat baru", async () => {
    const aturan = (await nextConfig.redirects?.()) ?? [];
    expect(aturan.some((r) => r.source === "/produk/bct-insight")).toBe(false);
  });
});
