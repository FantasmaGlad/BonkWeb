import { copyFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { commandsPageErrors } from "../src/data/commandsPage.ts";

const dir = process.argv[2];
if (!dir) throw new Error("usage: node scripts/commands-artifact.mjs <downloaded artifact folder>");
const files = readdirSync(dir);
const page = files.includes("index.html") ? readFileSync(join(dir, "index.html"), "utf8") : "";
const { version } = JSON.parse(readFileSync("src/data/releases.json", "utf8"));
const errors = commandsPageErrors(files, page, version);
if (errors.length > 0) throw new Error(`commands page refused: ${errors.join("; ")}`);
copyFileSync(join(dir, "index.html"), "public/commands/index.html");
console.log(`commands page of Bonk ${version} accepted`);
