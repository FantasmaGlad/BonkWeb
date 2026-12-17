import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { COMMANDS_DIR, readCommandsData } from "./commands-data.mjs";
import { commandsPage } from "./commands-html.mjs";

const { version } = JSON.parse(readFileSync("src/data/releases.json", "utf8"));
const data = readCommandsData(process.argv[2] ?? COMMANDS_DIR, version);
mkdirSync("public/commands", { recursive: true });
writeFileSync("public/commands/index.html", commandsPage(data));
console.log(`${data.commands.length} commands, ${data.errors.length} error codes, Bonk ${version}`);
