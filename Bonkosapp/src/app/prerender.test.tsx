import { existsSync } from "node:fs";
import { act, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LANGUAGES, splitPath } from "../i18n/language";
import { head, mount, NOT_FOUND, PAGES, visitorTexts } from "../prerender";
import { DICTIONARIES, open, prepareAppTests, violations } from "../test/app";
import { browseAs, CATALOG, UBUNTU_FIREFOX } from "../test/fixtures";
import { titleOf } from "./meta";

prepareAppTests();

const prerendered = async (path: string): Promise<string> => {
  history.replaceState(null, "", path);
  const container = document.createElement("div");
  document.body.append(container);
  const root = await act(async () =>
    mount(container, CATALOG, DICTIONARIES[splitPath(path).language]),
  );
  await act(async () => new Promise((resolve) => setTimeout(resolve, 20)));
  const html = container.innerHTML;
  act(() => root.unmount());
  container.remove();
  return html;
};

describe("prerendered pages", () => {
  it.each(PAGES)("$path says nothing of the computer that renders it", async (page) => {
    browseAs("Mozilla/5.0 (linux) AppleWebKit/537.36 (KHTML, like Gecko) jsdom/31.0.1", "linux");
    const html = await prerendered(page.path);
    expect(visitorTexts(html, DICTIONARIES[page.language])).toEqual([]);
  });

  it("are the same on any computer", async () => {
    browseAs("Mozilla/5.0 (linux) AppleWebKit/537.36 (KHTML, like Gecko) jsdom/31.0.1", "linux");
    expect(await prerendered("/")).toContain("Download Bonk");
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    expect(await prerendered("/")).not.toContain("Download for Linux");
    expect(await prerendered("/install/")).not.toContain('aria-current="true"');
  });

  it("finds the system once the page runs in the browser", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/");
    expect(screen.getByRole("link", { name: /Download for Linux/ })).toBeTruthy();
  });
});

describe("unknown address", () => {
  it.each([
    ["/nowhere/", "Page not found", "Back to the home page", "/"],
    ["/fr/nowhere/", "Page introuvable", "Retour à l'accueil", "/fr/"],
  ])("%s says so in the visitor's language", async (address, title, home, href) => {
    const { container } = open(address);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
    expect(screen.getByRole("link", { name: home }).getAttribute("href")).toBe(href);
    expect(container.querySelector("nav a[aria-current]")).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("has its own file, kept out of search engines and of the site map", () => {
    expect(NOT_FOUND.path).toBe("/404.html");
    expect(PAGES.map(({ path }) => path)).not.toContain(NOT_FOUND.path);
    const tags = head(NOT_FOUND, null, DICTIONARIES.en);
    expect(tags).toContain("<title>Page not found | Bonk</title>");
    expect(tags).toContain('<meta name="robots" content="noindex" />');
    expect(tags).not.toContain("canonical");
  });
});

describe("languages", () => {
  const tagsOf = (page: (typeof PAGES)[number]) => head(page, CATALOG, DICTIONARIES[page.language]);

  it("give each page one address, its own canonical, and the same alternates", () => {
    expect(new Set(PAGES.map(({ path }) => path)).size).toBe(PAGES.length);
    expect(PAGES.length % LANGUAGES.length).toBe(0);
    for (const page of PAGES) {
      const tags = tagsOf(page);
      const same = splitPath(page.path).path;
      expect(tags).toContain(`<link rel="canonical" href="https://bonk-os.app${page.path}" />`);
      const alternates = [...tags.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)];
      expect(alternates.map(([, tag]) => tag)).toEqual([
        ...LANGUAGES.map(({ tag }) => tag),
        "x-default",
      ]);
      expect(alternates.map(([, , href]) => href)).toContain(`https://bonk-os.app${page.path}`);
      expect(alternates.at(-1)?.[2]).toBe(`https://bonk-os.app${same}`);
    }
  });

  it("show the window in the preview of the home and download pages, the logo elsewhere", () => {
    const used = new Set<string>();
    for (const page of PAGES) {
      const tags = [...tagsOf(page).matchAll(/property="og:image" content="([^"]*)"/g)];
      const shown = ["home", "download"].includes(page.route.view) ? "app-" : "";
      const file = `/share/${shown}${page.language}.png`;
      expect(
        tags.map(([, url]) => url),
        page.path,
      ).toEqual([`https://bonk-os.app${file}`]);
      expect(existsSync(`public${file}`), file).toBe(true);
      used.add(file);
    }
    expect(used.size).toBe(2 * LANGUAGES.length);
  });

  it("have a title that says the need, then the name", () => {
    for (const page of [...PAGES, NOT_FOUND]) {
      expect(titleOf(DICTIONARIES[page.language], page.route), page.path).toMatch(
        /^(?!.*Bonk.*Bonk).+ \| Bonk$/,
      );
    }
  });

  it("have a distinct title and description", () => {
    for (const name of ["title", "description"]) {
      const said = PAGES.map(
        (page) =>
          (name === "title" ? /<title>([^<]*)/ : /name="description" content="([^"]*)"/).exec(
            tagsOf(page),
          )?.[1],
      );
      expect(said.every(Boolean)).toBe(true);
      expect(new Set(said).size, name).toBe(PAGES.length);
    }
  });
});
