import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { entryOf, LANGUAGES, localized } from "../i18n/language";
import { header, open, prepareAppTests } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";

prepareAppTests();

describe("language", () => {
  it("follows the address and tells the document", () => {
    open("/fr/");
    expect(header().getByRole("link", { name: "Systèmes" }).getAttribute("href")).toBe(
      "/fr/images/",
    );
    expect(document.documentElement.lang).toBe("fr");
    expect(document.documentElement.dir).toBe("ltr");
    cleanup();
    open("/ar/");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });

  it("links the same page in each language, by its own name", () => {
    open("/fr/images/?system=haiku");
    const menu = within(header().getByRole("group"));
    expect(menu.queryByRole("link", { name: "Français" })).toBeNull();
    for (const { code, tag, name } of LANGUAGES.filter((entry) => entry.code !== "fr")) {
      const link = menu.getByRole("link", { name });
      expect(link.getAttribute("href")).toBe(`${localized("/images/", code)}?system=haiku`);
      expect(link.getAttribute("hreflang")).toBe(tag);
    }
  });

  it("names itself, keeps the anchor and closes with Escape", () => {
    open("/fr/install/#apt");
    const menu = header().getByRole("group") as HTMLDetailsElement;
    const button = menu.querySelector("summary");
    expect(button?.getAttribute("aria-label")).toBe("Langue: Français, FR");
    expect(menu.querySelector('a[hreflang="es"]')?.getAttribute("href")).toBe("/es/install/#apt");
    menu.open = true;
    fireEvent(menu, new Event("toggle"));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(menu.open).toBe(false);
  });

  it.each(LANGUAGES)("has the text it shows in its name, outside brackets ($code)", ({ code }) => {
    open(localized("/", code));
    const button = header().getByRole("group").querySelector("summary");
    const name = button?.getAttribute("aria-label")?.replaceAll(/\([^)]*\)/g, "");
    const shown = [...(button?.querySelectorAll("span") ?? [])].map((span) => span.textContent);
    expect(shown).toEqual([entryOf(code).name, code.toUpperCase()]);
    for (const text of shown) {
      expect(name).toContain(text);
    }
  });

  const opened = (address: string) => {
    const view = open(address);
    const menu = header().getByRole("group") as HTMLDetailsElement;
    menu.open = true;
    fireEvent(menu, new Event("toggle"));
    return { ...view, menu };
  };

  it("gives the focus back to its button when Escape closes it from a link", () => {
    const { menu } = opened("/fr/");
    within(menu).getByRole("link", { name: "Español" }).focus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(menu.open).toBe(false);
    expect(document.activeElement).toBe(menu.querySelector("summary"));
  });

  it("leaves the focus where it is when Escape closes it from elsewhere", () => {
    const { menu } = opened("/fr/");
    const link = header().getByRole("link", { name: "Systèmes" });
    link.focus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(menu.open).toBe(false);
    expect(document.activeElement).toBe(link);
  });

  it.each([
    ["/fr/", "/fr/images/"],
    ["/fr/images/?system=haiku", "/fr/images/"],
    ["/fr/images/ubuntu/", "/fr/images/"],
  ])("closes when a link followed from the keyboard changes the page (%s)", (from, to) => {
    const { menu } = opened(from);
    expect(menu.open).toBe(true);
    fireEvent.click(header().getByRole("link", { name: "Systèmes" }));
    expect(`${location.pathname}${location.search}`).toBe(to);
    expect(menu.open).toBe(false);
  });

  it("closes when one of its languages is followed", () => {
    const { menu } = opened("/fr/images/");
    fireEvent.click(within(menu).getByRole("link", { name: "Español" }));
    expect(menu.open).toBe(false);
  });

  it("closes on a press outside, not on a press inside", () => {
    const { menu, container } = opened("/fr/");
    fireEvent.pointerDown(within(menu).getByRole("link", { name: "Español" }));
    expect(menu.open).toBe(true);
    fireEvent.pointerDown(container.querySelector("main") as HTMLElement);
    expect(menu.open).toBe(false);
  });

  it("stays in English at the root, whatever the browser asks", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64", "fr-FR");
    open("/");
    expect(header().getByRole("link", { name: "Systems" }).getAttribute("href")).toBe("/images/");
  });
});

describe("navigation", () => {
  it("changes view without reloading the page and keeps the address language", async () => {
    const { container } = open("/fr/");
    const root = container.firstChild;
    const pages = history.length;
    fireEvent.click(header().getByRole("link", { name: "Systèmes" }));
    expect(`${location.pathname}${location.search}`).toBe("/fr/images/");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Systèmes");
    expect(document.title).toBe("Images Linux, BSD et Windows avec leur SHA-256 | Bonk");
    expect(history.length).toBe(pages + 1);
    fireEvent.click(header().getByRole("link", { name: /^Téléchargement/ }));
    expect(`${location.pathname}${location.search}`).toBe("/fr/install/");
    expect(container.firstChild).toBe(root);
  });

  it("serves the guide under /docs/, language included, with a table of contents to each section", () => {
    open("/fr/docs/");
    expect(`${location.pathname}${location.search}`).toBe("/fr/docs/");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Guide");
    expect(document.title).toBe("Écrire et vérifier une clé USB amorçable | Bonk");
    const contents = within(screen.getByRole("navigation", { name: "Sommaire" }));
    for (const link of contents.getAllByRole("link")) {
      const id = link.getAttribute("href")?.slice(1) ?? "";
      expect(document.getElementById(id)?.tagName).toBe("SECTION");
    }
    expect(screen.getByRole("link", { name: "page de téléchargement" }).getAttribute("href")).toBe(
      "/fr/install/",
    );
    expect(screen.getByRole("link", { name: "référence des commandes" }).getAttribute("href")).toBe(
      "/commands/",
    );
  });
});
