import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { countsErrors } from "./counts.mjs";
import { parseSha256Sums } from "./sha256sums.mjs";

const LATEST = "src/data/releases.json";
const HISTORY = "src/data/history.json";

if (process.argv.includes("--sample")) {
  for (const file of [LATEST, HISTORY]) {
    if (!existsSync(file)) {
      copyFileSync(file.replace(".json", ".sample.json"), file);
    }
  }
  process.exit(0);
}

const REPO = "FantasmaGlad/Bonk";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "bonk-site",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

const get = async (url) => {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
};

const filesOf = async (release) => {
  const base = `https://github.com/${REPO}/releases/download/${release.tag_name}`;
  const hashes = parseSha256Sums(await (await get(`${base}/SHA256SUMS`)).text());
  const assets = release.assets
    .filter((asset) => hashes.has(asset.name))
    .map((asset) => ({ name: asset.name, size: asset.size, sha256: hashes.get(asset.name) }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (assets.length === 0) throw new Error(`${release.tag_name}: no asset listed in SHA256SUMS`);
  return {
    version: release.tag_name.replace(/^v/, ""),
    tag: release.tag_name,
    published: release.published_at.slice(0, 10),
    base,
    assets,
  };
};

const readCounts = async () => {
  const read = await fetch(
    "https://raw.githubusercontent.com/FantasmaGlad/bonk-packages/counters/downloads.json",
  ).then(
    (response) => (response.ok ? response.json() : null),
    () => null,
  );
  const errors = read === null ? ["not read"] : countsErrors(read);
  if (errors.length === 0) {
    mkdirSync("public/api", { recursive: true });
    writeFileSync("public/api/downloads.json", `${JSON.stringify(read, null, 2)}\n`);
    return read;
  }
  console.warn(
    `download counts refused (${errors.join("; ")}): no /api/downloads.json and no homepage count`,
  );
  return null;
};

const api = `https://api.github.com/repos/${REPO}/releases`;
const latest = await (await get(`${api}/latest`)).json();
const published = (await (await get(`${api}?per_page=100`)).json())
  .filter(
    (release) => !release.draft && !release.prerelease && release.tag_name !== latest.tag_name,
  )
  .sort((a, b) => b.published_at.localeCompare(a.published_at));
const counts = await readCounts();

const data = {
  ...(await filesOf(latest)),
  base: `https://packages.bonk-os.app/dl/site/${latest.tag_name}`,
  downloads: counts?.github?.all_files ?? null,
};
const older = await Promise.all(published.map(filesOf));
writeFileSync(LATEST, `${JSON.stringify(data, null, 2)}\n`);
writeFileSync(HISTORY, `${JSON.stringify(older, null, 2)}\n`);
writeFileSync("public/version.txt", `${data.version}\n`);
console.log(
  `${data.tag}: ${data.assets.length} files, ${data.downloads} downloads, ${older.length} older releases`,
);
