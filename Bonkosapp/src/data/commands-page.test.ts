import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { COMMANDS } from "./commands";
import { RELEASE } from "./releases";

const page = readFileSync("public/commands/index.html", "utf8");

const longFlag = (flag: string): string => flag.match(/--[a-z][\w-]*/)?.[0] ?? flag;

it("the commands page comes from the release offered for download, without script", () => {
  expect(page).toContain(`as printed by Bonk ${RELEASE.version}`);
  expect(page).toContain('id="errors"');
  expect(page).toContain("<h2>bonk write</h2>");
  expect(page).toContain('href="/commands/site.css"');
  expect(page).not.toContain("<script");
  expect(page).not.toContain("<style");
});

it("the former /reference/ address redirects to /commands/, without script", () => {
  const redirect = readFileSync("public/reference/index.html", "utf8");
  expect(redirect).toContain('content="0; url=/commands/"');
  expect(redirect).toContain('rel="canonical" href="https://bonk-os.app/commands/"');
  expect(redirect).not.toContain("<script");
});

it("describes every command and option the release prints", () => {
  const described = new Map(COMMANDS.commands.map((entry) => [entry.command, entry]));
  const globals = new Set(COMMANDS.global.map((option) => longFlag(option.flag)));
  const helps = [...page.matchAll(/<h2>(bonk[^<]*)<\/h2>\n<pre><code>([\s\S]*?)<\/code><\/pre>/g)];
  expect(helps.length).toBeGreaterThan(10);
  for (const [, name = "", help = ""] of helps) {
    if (help.includes("\nCommands:\n")) continue;
    const entry = described.get(name);
    expect(entry, name).toBeDefined();
    const options = new Set(entry?.options.map((option) => longFlag(option.flag)));
    for (const [, flag = ""] of help.matchAll(/^\s+(?:-\w, )?(--[\w-]+)/gm)) {
      if (flag === "--help" || flag === "--version" || globals.has(flag)) continue;
      expect(options.has(flag), `${name} ${flag}`).toBe(true);
    }
  }
});
