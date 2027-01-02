import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GUIDE_GROUPS, GUIDE_PAGES, type GuideGroup, type GuidePageId } from "../data/guidePages";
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

  it("waits to load every image of a page that opens on a film", () => {
    const { container } = open(guidePath("write-usb"));
    const images = [...container.querySelectorAll("figure img")];
    expect(images.length).toBeGreaterThanOrEqual(6);
    expect(new Set(images.map((image) => image.getAttribute("loading")))).toEqual(
      new Set(["lazy"]),
    );
  });

  it("shows each image with its size, and waits to load all but the first", () => {
    const { container } = open(guidePath("bootable-usb-android"));
    const images = [...container.querySelectorAll("figure img")];
    expect(images.length).toBeGreaterThanOrEqual(4);
    expect(images.map((image) => image.getAttribute("loading"))).toEqual(
      images.map((_, index) => (index === 0 ? "eager" : "lazy")),
    );
    for (const image of container.querySelectorAll("figure :is(img, source)")) {
      expect(Number(image.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(image.getAttribute("height"))).toBeGreaterThan(0);
    }
  });

  it("shows on a phone, and at night, an image made for them", () => {
    const { container } = open(guidePath("write-usb"));
    const [first] = container.querySelectorAll("picture");
    expect([...(first?.querySelectorAll("source") ?? [])].map(({ media }) => media)).toEqual([
      "(max-width: 40rem) and (prefers-color-scheme: dark)",
      "(max-width: 40rem)",
      "(prefers-color-scheme: dark)",
    ]);
  });

  it("goes on counting the steps after an image", () => {
    const { container } = open(guidePath("windows-usb-linux-mac"));
    const lists = [...container.querySelectorAll("#window ol")];
    let next = 1;
    for (const list of lists) {
      expect(Number(list.getAttribute("start") ?? 1)).toBe(next);
      next += list.children.length;
    }
    expect(lists.length).toBeGreaterThan(1);
  });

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
      const groups = Object.entries(GUIDE_GROUPS) as [GuideGroup, readonly GuidePageId[]][];
      const regions = groups.map(([group, guides]) => {
        const region = screen.getByRole("region", { name: pages.groups[group] });
        const links = within(region).getAllByRole("link");
        expect(links.map((link) => link.getAttribute("href"))).toEqual(
          guides.map((guide) => localized(guidePath(guide), code)),
        );
        for (const guide of guides) {
          expect(region.textContent).toContain(pages.items[guide].need);
        }
        return region;
      });
      const last = regions.at(-1) as HTMLElement;
      const nav = screen.getByRole("navigation", { name: contents });
      expect(last.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(await violations(container)).toEqual([]);
    },
  );

  it.each(["/", "/install/", "/ar/", "/ar/install/"])("give the first drive from %s", (address) => {
    const { container } = open(address);
    const path = guidePath("write-usb");
    const href = address.startsWith("/ar") ? localized(path, "ar") : path;
    const links = [...container.querySelectorAll("main a")].map((link) =>
      link.getAttribute("href"),
    );
    expect(links.filter((link) => link === href)).toEqual([href]);
  });

  it("are reached from the check of each system page", () => {
    open("/fr/images/debian/");
    const { title } = DICTIONARIES.fr.docs.pages.items["verify-iso"];
    expect(screen.getByRole("link", { name: title }).getAttribute("href")).toBe(
      "/fr/docs/verify-iso/",
    );
  });
});
