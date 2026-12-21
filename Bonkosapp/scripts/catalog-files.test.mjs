import { expect, it } from "vitest";
import { catalogResponder, readFiles } from "./catalog-files.mjs";

const FILE = "https://catalog.example/v2/catalog.json";
const SIGNATURE = `${FILE}.sig`;
const BYTES = new TextEncoder().encode('{\n  "images": [ ]\n}\n');
const SIGNED = Uint8Array.from([0, 255, 10, 128]);
const online = async (url) => new Response(url === FILE ? BYTES : SIGNED);

const answered = async (respond, url) => [
  ...new Uint8Array(await (await respond(url)).arrayBuffer()),
];

it("answers with the exact bytes of the catalog and of its signature", async () => {
  const respond = catalogResponder(await readFiles([FILE, SIGNATURE], online));
  expect(await answered(respond, FILE)).toEqual([...BYTES]);
  expect(await answered(respond, SIGNATURE)).toEqual([...SIGNED]);
  expect((await respond("https://catalog.example/icons/a.png")).status).toBe(404);
});

it("answers more than once, as the page may ask again", async () => {
  const respond = catalogResponder(await readFiles([FILE], online));
  await answered(respond, FILE);
  expect(await answered(respond, FILE)).toEqual([...BYTES]);
});

it("refuses an incomplete catalog and leaves the page waiting without one", async () => {
  const missing = async () => new Response("", { status: 503 });
  await expect(readFiles([FILE], missing)).rejects.toThrow("503");
  const waited = await Promise.race([
    catalogResponder(null)(FILE),
    new Promise((resolve) => setTimeout(() => resolve("waiting"), 20)),
  ]);
  expect(waited).toBe("waiting");
});
