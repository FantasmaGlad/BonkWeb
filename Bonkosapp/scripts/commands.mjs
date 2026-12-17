import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SOURCE } from "../src/data/links.ts";
import { commandsPage } from "./commands-html.mjs";
import { download } from "./github.mjs";
import { scratch } from "./scratch.mjs";
import { assertSha256, verifiedSums } from "./signed-sums.mjs";

const { version: VERSION } = JSON.parse(readFileSync("src/data/releases.json", "utf8"));
if (!VERSION) throw new Error("version not found in src/data/releases.json");

async function downloadBonk() {
  const base = `${SOURCE}/releases/download/v${VERSION}`;
  const name = `bonk-cli-${VERSION}-linux-x86_64.tar.gz`;
  const sums = await verifiedSums(base);
  const archive = await download(`${base}/${name}`);
  assertSha256(name, archive, sums);
  const dir = scratch("bonk-commands-");
  writeFileSync(join(dir, name), archive);
  const untar = spawnSync("tar", ["-xzf", name], { cwd: dir });
  if (untar.status !== 0) throw new Error(untar.stderr.toString());
  return join(dir, `bonk-cli-${VERSION}-linux-x86_64`, "bonk");
}

const bonk = process.argv[2] ?? (await downloadBonk());

function run(args) {
  const result = spawnSync(bonk, args, { env: { PATH: process.env.PATH, NO_COLOR: "1" } });
  if (result.status !== 0) throw new Error(`bonk ${args.join(" ")}: ${result.stderr}`);
  return result.stdout.toString().trimEnd();
}

function commands(path) {
  const help = run([...path, "--help"]);
  const block = help.split("\n\nCommands:\n")[1]?.split("\n\n")[0] ?? "";
  const children = block
    .split("\n")
    .map((line) => line.trim().split(/\s+/)[0])
    .filter((name) => name && name !== "help");
  return [{ path, help }, ...children.flatMap((child) => commands([...path, child]))];
}

const all = commands([]);
const errors = JSON.parse(run(["explain", "--json"])).codes;

const page = commandsPage(VERSION, all, errors);

mkdirSync("public/commands", { recursive: true });
writeFileSync("public/commands/index.html", page);
console.log(`${all.length} commands, ${errors.length} error codes, Bonk ${VERSION}`);
