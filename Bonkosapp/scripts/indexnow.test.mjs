import { existsSync, readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import { changedPaths, digest } from "./digests.mjs";
import { announce, changed } from "./indexnow.mjs";

const answer = (body, status = 200) => vi.fn(async () => new Response(body, { status }));

afterEach(() => vi.unstubAllGlobals());

it("gives one digest to a page whose text is the same", () => {
  const page = '<main class="a"><h1>Debian</h1>\n<p>13.8.0</p></main>';
  expect(digest(page)).toMatch(/^[0-9a-f]{16}$/);
  expect(digest(page.replace('class="a"', 'class="b"'))).toBe(digest(page));
  expect(digest(page.replace("13.8.0", "13.9.0"))).not.toBe(digest(page));
});

it("names the pages that are new or changed, not those that are the same or gone", () => {
  const served = { "/": "a", "/docs/": "b", "/gone/": "c" };
  expect(changedPaths(served, { "/": "a", "/docs/": "d", "/new/": "e" })).toEqual([
    "/docs/",
    "/new/",
  ]);
});

it("compares with the served digests, and takes every page when there are none", async () => {
  const built = { "/": "a", "/docs/": "b" };
  vi.stubGlobal("fetch", answer('{"/":"a"}'));
  expect(await changed(built)).toEqual(["/docs/"]);
  vi.stubGlobal("fetch", answer("", 404));
  expect(await changed(built)).toEqual(["/", "/docs/"]);
  vi.stubGlobal("fetch", answer("", 503));
  await expect(changed(built)).rejects.toThrow("503");
});

it("announces the addresses with a key that the site serves", async () => {
  const fetched = answer("", 202);
  vi.stubGlobal("fetch", fetched);
  expect(await announce(["/", "/fr/docs/"])).toBe(202);
  const [address, { method, body }] = fetched.mock.calls[0];
  const { host, key, keyLocation, urlList } = JSON.parse(body);
  expect([address, method, host]).toEqual([
    "https://api.indexnow.org/indexnow",
    "POST",
    "bonk-os.app",
  ]);
  expect(urlList).toEqual(["https://bonk-os.app/", "https://bonk-os.app/fr/docs/"]);
  expect(keyLocation).toBe(`https://bonk-os.app/${key}.txt`);
  expect(existsSync(`public/${key}.txt`)).toBe(true);
  expect(readFileSync(`public/${key}.txt`, "utf8").trim()).toBe(key);
  vi.stubGlobal("fetch", answer("key not valid", 403));
  await expect(announce(["/"])).rejects.toThrow("403 key not valid");
});
