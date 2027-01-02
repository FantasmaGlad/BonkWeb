import { appendFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { SITE } from "../src/data/links.ts";
import { changedPaths, DIGESTS } from "./digests.mjs";

const KEY = "3cccf0ca7ae2fb6314227bf8a07370a6";
const SERVICE = "https://api.indexnow.org/indexnow";
const NOT_FOUND = 404;
const patience = () => AbortSignal.timeout(20_000);

export async function changed(built) {
  const response = await fetch(`${SITE}/${DIGESTS}`, { signal: patience() });
  if (response.status === NOT_FOUND) return Object.keys(built);
  if (!response.ok) throw new Error(`${DIGESTS}: ${response.status}`);
  return changedPaths(await response.json(), built);
}

export async function announce(paths) {
  const response = await fetch(SERVICE, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: `${SITE}/${KEY}.txt`,
      urlList: paths.map((path) => `${SITE}${path}`),
    }),
    signal: patience(),
  });
  if (!response.ok) throw new Error(`${SERVICE}: ${response.status} ${await response.text()}`);
  return response.status;
}

async function compare() {
  const built = JSON.parse(readFileSync(`dist/${DIGESTS}`, "utf8"));
  const paths = await changed(built).catch((error) => {
    console.warn(`the served pages are not compared: ${error}`);
    return [];
  });
  console.log(`${paths.length} pages changed`);
  appendFileSync(process.env.GITHUB_OUTPUT, `changed=${JSON.stringify(paths)}\n`);
}

async function send() {
  const paths = JSON.parse(process.env.CHANGED);
  console.log(`${paths.length} pages announced, answer ${await announce(paths)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await (process.argv[2] === "send" ? send() : compare());
}
