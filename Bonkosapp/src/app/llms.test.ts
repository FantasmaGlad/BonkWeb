import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMMANDS } from "../data/commands";
import { en } from "../i18n/en";
import { CATALOG } from "../test/fixtures";
import type { Release } from "../types/release";
import { commandAnchor, llmsText, pageAnchors } from "./llms";

const RELEASE: Release = {
  version: "0.1.8",
  tag: "v0.1.8",
  published: "2026-12-04",
  base: "https://packages.bonk-os.app/dl/site/v0.1.8",
  assets: [],
  downloads: 3993,
};
const PAGE = readFileSync("public/commands/index.html", "utf8");
const text = (overrides: Partial<Parameters<typeof llmsText>[0]> = {}) =>
  llmsText({
    text: en,
    catalog: CATALOG,
    release: RELEASE,
    commands: COMMANDS,
    history: [RELEASE],
    anchors: pageAnchors(PAGE),
    ...overrides,
  });

describe("llms.txt", () => {
  it("follows the llmstxt.org layout: title, summary, then link lists", () => {
    const lines = text().split("\n");
    expect(lines[0]).toBe("# Bonk");
    expect(lines[2]).toBe(`> ${en.descriptions.home}`);
    for (const heading of [
      "## Guide",
      "## Commands",
      "## Install",
      "## Catalog",
      "## Documentation",
      "## Security",
      "## Contributing",
      "## Optional",
    ]) {
      expect(lines).toContain(heading);
    }
  });

  it("states the release, the catalog figures and the download count", () => {
    const out = text();
    expect(out).toContain("Bonk 0.1.8, published on 2026-12-04.");
    expect(out).toContain("of 9 images of 4 systems, read every day");
    expect(out).toContain("counted each day: 3993.");
  });

  it("leaves out the figures it cannot read", () => {
    const out = text({ catalog: null, release: { ...RELEASE, downloads: null } });
    expect(out).not.toMatch(/images of \d+ systems/);
    expect(out).not.toContain("counted each day:");
    expect(out).toContain("Bonk 0.1.8, published on 2026-12-04.");
  });

  it("links only absolute addresses, every site of the project included", () => {
    const out = text();
    expect(out).not.toMatch(/\]\(\//);
    for (const host of ["packages", "catalog", "docs", "security"]) {
      expect(out).toContain(`](https://${host}.bonk-os.app`);
    }
  });

  it("gives every link a note without a final period", () => {
    const links = text()
      .split("\n")
      .filter((line) => /^\s*- \[/.test(line));
    expect(links.length).toBeGreaterThan(50);
    for (const line of links) expect(line, line).toMatch(/^\s*- \[[^\]]+\]\([^)]+\): .*[^.]$/);
  });

  it("lists every published version", () => {
    const out = text({
      history: [RELEASE, { ...RELEASE, version: "0.1.7", published: "2026-12-01" }],
    });
    expect(out).toContain(
      "[Bonk 0.1.7](https://bonk-os.app/releases/0.1.7/): Published on 2026-12-01",
    );
  });

  it("links each command to its anchor on the command page, and only those it has", () => {
    const anchors = pageAnchors(PAGE);
    const linked = [...text().matchAll(/\/commands\/#([\w-]+)/g)].map((match) => match[1]);
    expect(linked.length).toBeGreaterThan(10);
    for (const anchor of linked) expect(anchors.has(anchor ?? ""), anchor).toBe(true);
    const missing = text({ anchors: new Set() });
    expect(missing).not.toMatch(/\/commands\/#/);
    const first = COMMANDS.commands[0]?.command ?? "";
    expect(text({ anchors: new Set([commandAnchor(first)]) })).toContain(
      `#${commandAnchor(first)})`,
    );
  });

  it("asks for issues and pull requests in English", () => {
    const contributing = text().split("## Contributing")[1]?.split("## Optional")[0] ?? "";
    expect(contributing).toContain("issues and pull requests are in English");
    expect(contributing).toContain("Bug reports and proposals, in English\n");
  });

  it("links each section of the package site by its anchor", () => {
    const linked = [...text().matchAll(/\(https:\/\/packages\.bonk-os\.app\/#([\w-]+)\)/g)].map(
      (match) => match[1],
    );
    expect(linked).toEqual([
      "apt",
      "dnf",
      "zypper",
      "pacman",
      "freebsd",
      "portage",
      "homebrew",
      "scoop",
      "termux",
      "scripts",
      "keys",
    ]);
  });
});
