import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMMANDS } from "../data/commands";
import { en } from "../i18n/en";
import { CATALOG } from "../test/fixtures";
import type { Release } from "../types/release";
import { commandAnchor, llmsText } from "./llms";

const RELEASE: Release = {
  version: "0.1.8",
  tag: "v0.1.8",
  published: "2026-12-04",
  base: "https://packages.bonk-os.app/dl/site/v0.1.8",
  assets: [],
  downloads: 3993,
};
const text = (overrides: Partial<Parameters<typeof llmsText>[0]> = {}) =>
  llmsText({ text: en, catalog: CATALOG, release: RELEASE, commands: COMMANDS, ...overrides });

describe("llms.txt", () => {
  it("follows the llmstxt.org layout: title, summary, then link lists", () => {
    const lines = text().split("\n");
    expect(lines[0]).toBe("# Bonk");
    expect(lines[2]).toBe(`> ${en.descriptions.home}`);
    for (const heading of ["## Guide", "## Commands", "## Install", "## Contributing"]) {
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

  it("links only absolute addresses of public pages", () => {
    const out = text();
    expect(out).not.toMatch(/\]\(\//);
    expect(out).not.toContain("docs.bonk-os.app");
  });

  it("points every command at an anchor of the command reference page", () => {
    const page = readFileSync("public/commands/index.html", "utf8");
    for (const { command } of COMMANDS.commands) {
      expect(page).toContain(`id="${commandAnchor(command)}"`);
    }
  });
});
