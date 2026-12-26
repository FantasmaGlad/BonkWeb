import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GUIDE_PAGES } from "../data/guidePages";
import { LANGUAGES, localized } from "../i18n/language";
import { PAGES } from "../prerender";
import { DICTIONARIES, GUIDE_TEXTS, header, open, prepareAppTests, violations } from "../test/app";
import { guidePath } from "./routes";

prepareAppTests();

const text = DICTIONARIES.en;
const { items } = text.docs.pages;
const trail = () => within(screen.getByRole("navigation", { name: text.breadcrumb }));

describe("page of a guide", () => {
  it.each(GUIDE_PAGES)("%s shows its title, its answer, its contents and its parts", (guide) => {
    const { intro, parts, title } = GUIDE_TEXTS.en[guide];
    const { container } = open(guidePath(guide));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(items[guide].title);
    expect(document.title).toBe(title);
    expect(container.querySelector(".lead")?.textContent).toBe(intro);
    const contents = within(screen.getByRole("navigation", { name: text.docs.contents }));
    expect(contents.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(
      parts.map(({ id }) => `#${id}`),
    );
    for (const { id } of parts) {
      expect(container.querySelector(`#${id}`)?.tagName).toBe("SECTION");
    }
    expect(header().getByRole("link", { name: text.nav.docs }).getAttribute("aria-current")).toBe(
      "page",
    );
  });

  it("goes back to the guide from its trail", () => {
    open(guidePath("multiboot-usb"));
    fireEvent.click(trail().getByRole("link", { name: text.nav.docs }));
    expect(location.pathname).toBe("/docs/");
    expect(document.title).toBe(text.titles.docs);
  });

  it("follows a link to another guide and to a section of the guide, without a reload", () => {
    const { container } = open(guidePath("multiboot-usb"));
    const root = container.firstChild;
    fireEvent.click(screen.getByRole("link", { name: "Windows drive" }));
    expect(location.pathname).toBe("/docs/windows-usb-linux-mac/");
    expect(document.title).toBe(GUIDE_TEXTS.en["windows-usb-linux-mac"].title);
    expect(container.firstChild).toBe(root);
    cleanup();
    open(guidePath("multiboot-usb"));
    fireEvent.click(screen.getByRole("link", { name: "hybrid mode" }));
    expect(`${location.pathname}${location.hash}`).toBe("/docs/#hybrid");
  });

  it("shows an error code before its cause, and a script on its own lines", () => {
    const { container } = open(guidePath("verify-iso"));
    const terms = [...container.querySelectorAll("#errors dt")].map((term) => term.textContent);
    expect(terms).toContain("E3005");
    const script = container.querySelector("#script pre");
    expect(script?.children.length).toBeGreaterThan(5);
    expect(script?.children[0]?.textContent).toBe("#!/bin/sh");
  });

  it.each(LANGUAGES.flatMap(({ code }) => GUIDE_PAGES.map((guide) => [code, guide] as const)))(
    "has no accessibility violation (%s, %s)",
    async (code, guide) => {
      const { container } = open(localized(guidePath(guide), code));
      expect(await violations(container)).toEqual([]);
    },
  );

  it("is written for each language", () => {
    const paths = PAGES.map(({ path }) => path);
    for (const { code } of LANGUAGES) {
      for (const guide of GUIDE_PAGES) {
        expect(paths).toContain(localized(guidePath(guide), code));
      }
    }
  });
});

describe("the guides elsewhere", () => {
  it.each(LANGUAGES)(
    "are listed with their need before the sections of the guide ($code)",
    async ({ code }) => {
      const { pages, contents } = DICTIONARIES[code].docs;
      const { container } = open(localized("/docs/", code));
      const list = screen.getByRole("region", { name: pages.title });
      expect(
        within(list)
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(GUIDE_PAGES.map((guide) => localized(guidePath(guide), code)));
      for (const guide of GUIDE_PAGES) {
        expect(list.textContent).toContain(pages.items[guide].need);
      }
      const nav = screen.getByRole("navigation", { name: contents });
      expect(list.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(await violations(container)).toEqual([]);
    },
  );

  it("are reached from the check of each system page", () => {
    open("/fr/images/debian/");
    const { title } = DICTIONARIES.fr.docs.pages.items["verify-iso"];
    expect(screen.getByRole("link", { name: title }).getAttribute("href")).toBe(
      "/fr/docs/verify-iso/",
    );
  });
});
