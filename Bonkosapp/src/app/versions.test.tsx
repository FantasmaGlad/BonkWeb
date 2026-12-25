import { act, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HISTORY, neighbors } from "../data/history";
import { APP_PLATFORMS, CLI_PLATFORMS } from "../data/platforms";
import { offeredFiles, RELEASE, resolvePlatforms } from "../data/releases";
import { localized } from "../i18n/language";
import { open, prepareAppTests, violations } from "../test/app";
import type { ReleaseFiles } from "../types/release";

prepareAppTests();

const release = (version: string): ReleaseFiles => ({
  version,
  tag: `v${version}`,
  published: "2026-12-01",
  base: `https://example.org/${version}`,
  assets: [],
});

describe("versions", () => {
  it("lists every release, the latest first, each with its page", async () => {
    const { container } = open("/releases/");
    const main = within(await screen.findByRole("main"));
    await main.findByRole("heading", { level: 1, name: "Versions" });
    const links = main
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/releases/"));
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      HISTORY.map(({ version }) => `/releases/${version}/`),
    );
    expect(links[0]?.closest("li")?.textContent).toContain("latest");
    expect(await violations(container)).toEqual([]);
  });

  it("offers the files of a release by system and processor", async () => {
    const { container } = open(`/releases/${RELEASE.version}/`);
    await screen.findByRole("heading", { level: 1, name: `Bonk ${RELEASE.version}` });
    expect(document.title).toBe(`Version ${RELEASE.version}: files and checksums | Bonk`);
    const builds = [APP_PLATFORMS, CLI_PLATFORMS]
      .flatMap((definitions) => resolvePlatforms(definitions, RELEASE))
      .flatMap((platform) => platform.builds);
    for (const build of builds) {
      expect(container.querySelector(`a[href="${build.url}"]`), build.name).toBeTruthy();
    }
    expect(screen.getByRole("link", { name: "Release notes" }).getAttribute("href")).toContain(
      `/releases/tag/${RELEASE.tag}`,
    );
    expect(await violations(container)).toEqual([]);
  });

  it.each([
    ["en", `${offeredFiles(RELEASE)} files to download`],
    ["fr", `${offeredFiles(RELEASE)} fichiers à télécharger`],
  ] as const)(
    "counts the files a page offers, the same in the list and on the page (%s)",
    (language, said) => {
      const { container, unmount } = open(localized(`/releases/${RELEASE.version}/`, language));
      const offered = [...container.querySelectorAll(`main a[href^="${RELEASE.base}/"]`)].filter(
        (link) => !link.getAttribute("href")?.endsWith("/SHA256SUMS"),
      );
      expect(offered.length).toBe(offeredFiles(RELEASE));
      expect(container.querySelector("main")?.textContent).toContain(said);
      unmount();
      open(localized("/releases/", language));
      const row = document.querySelector(
        `main a[href="${localized(`/releases/${RELEASE.version}/`, language)}"]`,
      );
      expect(row?.closest("li")?.textContent).toContain(said);
    },
  );

  it("shows the list for a version that was never published", async () => {
    open("/releases/99.0.0/");
    expect(await screen.findByRole("heading", { level: 1, name: "Versions" })).toBeTruthy();
    expect(document.title).toBe("All versions and release notes | Bonk");
    act(() => {
      history.pushState(null, "", `/releases/${RELEASE.version}/`);
      dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(document.title).toBe(`Version ${RELEASE.version}: files and checksums | Bonk`);
    act(() => {
      history.pushState(null, "", "/releases/98.0.0/");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(document.title).toBe("All versions and release notes | Bonk");
  });

  it("finds the releases before and after one", () => {
    const releases = ["0.3.0", "0.2.0", "0.1.0"].map(release);
    expect(neighbors(releases, "0.2.0")).toMatchObject({
      newer: { version: "0.3.0" },
      older: { version: "0.1.0" },
    });
    expect(neighbors(releases, "0.3.0").newer).toBeUndefined();
    expect(neighbors(releases, "0.1.0").older).toBeUndefined();
    expect(neighbors(releases, "9.9.9")).toEqual({});
  });
});
