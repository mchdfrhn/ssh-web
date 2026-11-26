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
  ["/industri/klinik", "/layanan/"],
  ["/industri/fnb/", "/layanan/"],
  ["/industri/distributor", "/layanan/"],
  ["/templates", "/karya/"],
  ["/templates/", "/karya/"],
  ["/templates/culinary-modern", "/karya/"],
])("URL lama %s dialihkan ke %s", (from, to) => {
  expect(resolve(from)).toBe(to);
});

test("URL baru tidak dialihkan", () => {
  expect(resolve("/layanan/")).toBe("/layanan/");
  expect(resolve("/karya/sipekad/")).toBe("/karya/sipekad/");
});
