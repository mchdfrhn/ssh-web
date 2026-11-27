import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getTransformedRoutes } from "@vercel/routing-utils";
import { expect, test } from "vitest";

const cfg = JSON.parse(readFileSync(join(process.cwd(), "vercel.json"), "utf8"));
const { routes, error } = getTransformedRoutes({ trailingSlash: cfg.trailingSlash, redirects: cfg.redirects });

/** Follow Vercel's compiled redirect routes until a non-redirect, like the edge would. */
type RedirectRoute = { src: string; status?: number; headers?: Record<string, string> };
const redirects = (routes ?? []).filter((r): r is RedirectRoute & typeof r => "src" in r && Boolean((r as RedirectRoute).status));

function resolve(path: string): string {
  let cur = path;
  for (let i = 0; i < 5; i++) {
    const hit = redirects.find((r) => new RegExp(r.src).test(cur));
    if (!hit) return cur;
    const m = new RegExp(hit.src).exec(cur)!;
    cur = hit.headers!.Location.replace(/\$(\d+)/g, (_: string, n: string) => m[Number(n)] ?? "");
  }
  return cur;
}

test("konfigurasi valid", () => {
  expect(error).toBeNull();
});

test.each([
  // Before 2026-11-28 Indonesian lived at the root and English under /en/.
  ["/en/", "/"],
  ["/en", "/"],
  ["/en/work/sipekad/", "/work/sipekad/"],
  ["/en/start-a-project/", "/start-a-project/"],
  ["/karya/", "/id/karya/"],
  ["/karya/sipekad/", "/id/karya/sipekad/"],
  ["/layanan/sistem-aplikasi/", "/id/layanan/sistem-aplikasi/"],
  ["/sektor/properti/", "/id/sektor/properti/"],
  ["/cara-kerja/", "/id/cara-kerja/"],
  ["/tentang/", "/id/tentang/"],
  ["/mulai-proyek/", "/id/mulai-proyek/"],
  ["/insights/kapan-butuh-sistem-internal/", "/id/insights/kapan-butuh-sistem-internal/"],
  // Legacy site
  ["/industri/klinik", "/id/layanan/"],
  ["/industri/fnb/", "/id/layanan/"],
  ["/templates", "/id/karya/"],
  ["/templates/", "/id/karya/"],
  ["/templates/culinary-modern", "/id/karya/"],
])("URL lama %s dialihkan ke %s", (from, to) => {
  expect(resolve(from)).toBe(to);
});

test.each(["/", "/work/", "/work/sipekad/", "/insights/", "/insights/when-you-need-an-internal-system/", "/id/", "/id/karya/sipekad/", "/id/insights/"])(
  "URL baru %s tidak dialihkan",
  (path) => {
    expect(resolve(path)).toBe(path);
  },
);
