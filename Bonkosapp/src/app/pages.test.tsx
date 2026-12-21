import { cleanup, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { COMMANDS } from "../data/commands";
import { HISTORY } from "../data/history";
import { APPS, RELEASE } from "../data/releases";
import { en } from "../i18n/en";
import { PAGES } from "../prerender";
import { open, prepareAppTests } from "../test/app";
import { CATALOG } from "../test/fixtures";
import { llmsText } from "./llms";

vi.mock("../data/releases.json", async () => {
  const { APP_PLATFORMS, CLI_PLATFORMS } = await import("../data/platforms");
  const version = "9.0.0";
  const assets = [...APP_PLATFORMS, ...CLI_PLATFORMS].flatMap(({ builds }) =>
    builds.map(({ file }) => ({
      name: file.replaceAll("{version}", version),
      size: 9_000_000,
      sha256: "0".repeat(64),
    })),
  );
  return {
    default: {
      version,
      tag: `v${version}`,
      published: "2027-01-01",
      base: "https://example.org",
      assets,
      downloads: null,
    },
  };
});

prepareAppTests();

const PROOF =
  /\btested\b|virtual machines only|emulation only|\bemulated\b|\bessayée?s?\b|\bémulée?s?\b/i;

describe("pages of a release with every file", () => {
  it.each(["en", "fr"])("state no proof limit (%s)", async (language) => {
    expect(APPS.some(({ os }) => os === "freebsd")).toBe(true);
    for (const { path } of PAGES) {
      const { container } = open(`${path}?lang=${language}`);
      await new Promise((resolve) => setTimeout(resolve));
      expect(container.innerHTML, path).not.toMatch(PROOF);
      cleanup();
    }
  });

  it("llms.txt states no proof limit", () => {
    const out = llmsText({
      text: en,
      catalog: CATALOG,
      release: RELEASE,
      history: HISTORY,
      commands: COMMANDS,
      anchors: new Set(),
    });
    expect(out).not.toMatch(PROOF);
    expect(out).toContain("FreeBSD 14+ (x86: FreeBSD 14)");
  });

  it.each([
    ["x86", "FreeBSD 14,", "FreeBSD 14+"],
    ["x86_64", "FreeBSD 14+", "FreeBSD 14,"],
    ["riscv", "FreeBSD 14+", "FreeBSD 14,"],
  ])("gives FreeBSD the release floor of the %s builds", (slug, floor, other) => {
    open(`/install/${slug}/?lang=fr`);
    const lead = document.querySelector(".lead")?.textContent ?? "";
    expect(lead).toContain(floor);
    expect(lead).not.toContain(other);
  });

  it("marks the FreeBSD x86 files with their release floor, and only them", () => {
    const { container } = open("/install/");
    const freebsd = screen.getByRole("heading", { level: 3, name: "FreeBSD 14+" }).parentElement;
    expect(freebsd?.querySelector("p")?.textContent).toBe(
      "Writing a drive is done from the command line, as root through doas or sudo.",
    );
    const floors = [...container.querySelectorAll("a[href]")]
      .filter((link) => /, FreeBSD 14$/.test(link.parentElement?.textContent ?? ""))
      .map((link) => link.getAttribute("href"));
    expect(floors).toEqual([
      "https://example.org/bonk-9.0.0-freebsd-i686.pkg",
      "https://example.org/bonk-cli-9.0.0-freebsd-i686.tar.gz",
    ]);
  });

  it("links the signed catalog to its JSON file, in the footer as in llms.txt", () => {
    const file = "https://catalog.bonk-os.app/v2/catalog.json";
    open("/");
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: en.footer.catalog }).getAttribute("href")).toBe(file);
    const out = llmsText({
      text: en,
      catalog: CATALOG,
      release: RELEASE,
      history: HISTORY,
      commands: COMMANDS,
      anchors: new Set(),
    });
    expect(out).toContain(`[${en.footer.catalog}](${file})`);
  });
});
