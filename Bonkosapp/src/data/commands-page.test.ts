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

const described = new Map(COMMANDS.commands.map((entry) => [entry.command, entry]));
const helps = [
  ...page.matchAll(/<h2>(bonk[^<]*)<\/h2>\n<pre><code>([\s\S]*?)<\/code><\/pre>/g),
].flatMap(([, name = "", escaped = ""]) => {
  const help = new DOMParser().parseFromString(escaped, "text/html").body.textContent ?? "";
  return help.includes("\nCommands:\n") ? [] : [{ name, help }];
});

const optionBlocks = (help: string): string[] =>
  (help.split("\nOptions:\n")[1] ?? "").split(/\n(?=\s+(?:-\w, )?--)/);

const valuesOf = (option: string): string[] => {
  const inline = /\[possible values: ([^\]]+)\]/.exec(option)?.[1]?.split(", ");
  return inline ?? [...option.matchAll(/^\s+- (\w+):/gm)].map((match) => match[1] ?? "");
};

const required = (flag: string): string => flag.replace(/^\[(.*)\]$/, "<$1>");

const describedArgs = (name: string, help: string, printed: readonly string[]): string[] => {
  const entry = described.get(name);
  const older = entry?.options.some(({ flag }) => !help.includes(longFlag(flag)));
  return (entry?.args ?? []).map(({ flag }, index) =>
    older && required(flag) === printed[index] ? required(flag) : flag,
  );
};

it("gives each command the arguments of its usage line, required or not", () => {
  for (const { name, help } of helps) {
    const usage = /^Usage: (.*)$/m.exec(help)?.[1] ?? "";
    const args = usage.slice(name.length).replace(" [OPTIONS]", "").split(" ").filter(Boolean);
    expect(described.has(name), name).toBe(true);
    expect(describedArgs(name, help, args), name).toEqual(args);
  }
});

it("lets an argument be required only by a release older than an option of its command", () => {
  const { args = [], options = [] } = described.get("bonk verify") ?? {};
  const help = options.map(({ flag }) => flag).join("\n");
  const printed = args.map(({ flag }) => required(flag));
  expect(describedArgs("bonk verify", help, printed)).toEqual(["<TARGET>", "[SOURCE]"]);
  expect(describedArgs("bonk verify", help.replace("--image", ""), printed)).toEqual(printed);
});

it("writes each option with the value the release prints, and names every value it takes", () => {
  for (const { name, help } of helps) {
    for (const block of optionBlocks(help)) {
      const printed = /^\s+(?:-\w, )?(--[\w-]+(?:(?: |\[=)<\w+>\]?)?)/.exec(block)?.[1] ?? "";
      const row = described
        .get(name)
        ?.options.find(({ flag }) => longFlag(flag) === longFlag(printed));
      if (!row) continue;
      expect(row.flag, name).toBe(printed);
      for (const value of valuesOf(block)) {
        expect(row.text.en, `${name} ${row.flag}`).toMatch(new RegExp(`\\b${value}\\b`));
        expect(row.text.fr, `${name} ${row.flag}`).toMatch(new RegExp(`\\b${value}\\b`));
      }
    }
  }
});

it("explains each value of an option once", () => {
  const texts = COMMANDS.commands.flatMap(({ command, options }) =>
    options.flatMap(({ flag, text }) =>
      [text.en, text.fr].map((said) => ({ command, flag, said })),
    ),
  );
  for (const { command, flag, said } of texts) {
    const values = said.split(/ ?; /).flatMap((part) => /^(\w+) ?: /.exec(part)?.[1] ?? []);
    expect(values, `${command} ${flag}`).toEqual([...new Set(values)]);
  }
});

it("describes every command and option the release prints", () => {
  const globals = new Set(COMMANDS.global.map((option) => longFlag(option.flag)));
  expect(helps.length).toBeGreaterThan(10);
  for (const { name, help } of helps) {
    const entry = described.get(name);
    expect(entry, name).toBeDefined();
    const options = new Set(entry?.options.map((option) => longFlag(option.flag)));
    for (const [, flag = ""] of help.matchAll(/^\s+(?:-\w, )?(--[\w-]+)/gm)) {
      if (flag === "--help" || flag === "--version" || globals.has(flag)) continue;
      expect(options.has(flag), `${name} ${flag}`).toBe(true);
    }
  }
});
