import { act, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { head, mount, NOT_FOUND, PAGES, visitorTexts } from "../prerender";
import { open, prepareAppTests, violations } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";

prepareAppTests();

const prerendered = async (path: string): Promise<string> => {
  history.replaceState(null, "", path);
  const container = document.createElement("div");
  document.body.append(container);
  const root = await act(async () => mount(container));
  await act(async () => new Promise((resolve) => setTimeout(resolve, 20)));
  const html = container.innerHTML;
  act(() => root.unmount());
  container.remove();
  return html;
};

describe("prerendered pages", () => {
  it("say nothing of the computer that renders them", async () => {
    browseAs("Mozilla/5.0 (linux) AppleWebKit/537.36 (KHTML, like Gecko) jsdom/31.0.1", "linux");
    for (const { path } of PAGES) {
      expect(visitorTexts(await prerendered(path)), path).toEqual([]);
    }
    expect(await prerendered("/")).toContain("Download Bonk");
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    expect(await prerendered("/")).not.toContain("Download for Linux");
    expect(await prerendered("/install/")).not.toContain('aria-current="true"');
  });

  it("hold the catalog the application verified", async () => {
    expect(await prerendered("/images/")).toContain("4 systems, 9 images");
  });

  it("wait for a catalog that does not come instead of calling it unreadable", async () => {
    vi.stubGlobal("fetch", () => new Promise(() => undefined));
    const html = await prerendered("/images/");
    expect(visitorTexts(html)).toEqual([]);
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
    ["/404.html?lang=fr", "Page introuvable", "Retour à l'accueil", "/?lang=fr"],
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
    const tags = head(NOT_FOUND.route, null);
    expect(tags).toContain("<title>Bonk: page not found</title>");
    expect(tags).toContain('<meta name="robots" content="noindex" />');
    expect(tags).not.toContain("canonical");
  });
});
