import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { APPS } from "../data/releases";
import { en } from "../i18n/en";
import { LANGUAGES, localized } from "../i18n/language";
import { PAGES } from "../prerender";
import { DICTIONARIES, open, prepareAppTests } from "../test/app";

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
  it("offer FreeBSD", () => {
    expect(APPS.some(({ os }) => os === "freebsd")).toBe(true);
  });

  it.each(PAGES)("$path states no proof limit", async ({ path }) => {
    const { container } = open(path);
    await screen.findByRole("heading", { level: 1 });
    expect(container.innerHTML).not.toMatch(PROOF);
  });

  it.each([
    ["x86", "FreeBSD 14,", "FreeBSD 14+"],
    ["x86_64", "FreeBSD 14+", "FreeBSD 14,"],
    ["riscv", "FreeBSD 14+", "FreeBSD 14,"],
  ])("gives FreeBSD the release floor of the %s builds", (slug, floor, other) => {
    open(`/fr/install/${slug}/`);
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

  it.each(LANGUAGES)(
    "links the support page beside the project, in the footer ($code)",
    ({ code }) => {
      open(localized("/", code));
      const { project, source, support } = DICTIONARIES[code].footer;
      const footer = within(screen.getByRole("contentinfo"));
      const link = footer.getByRole("link", { name: support });
      expect(link.getAttribute("href")).toBe("https://github.com/sponsors/FantasmaGlad");
      const column = footer.getByRole("heading", { name: project }).parentElement as HTMLElement;
      expect(within(column).getByRole("link", { name: source })).toBeTruthy();
      expect(column.contains(link)).toBe(true);
    },
  );

  it("links the signed catalog to its JSON file, in the footer", () => {
    const file = "https://catalog.bonk-os.app/v2/catalog.json";
    open("/");
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: en.footer.catalog }).getAttribute("href")).toBe(file);
  });
});
