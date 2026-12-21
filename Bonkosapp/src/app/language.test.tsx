import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { header, open, prepareAppTests } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";

prepareAppTests();

describe("language", () => {
  it("follows the address, without a language button, and tells the document", () => {
    open("/?lang=fr");
    expect(screen.queryByRole("button", { name: /English|Français/ })).toBeNull();
    expect(header().getByRole("link", { name: "Systèmes" }).getAttribute("href")).toBe(
      "/images/?lang=fr",
    );
    expect(document.documentElement.lang).toBe("fr");
  });

  it("follows the browser when the address says nothing, without writing it in links", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64", "fr-FR");
    open("/");
    expect(header().getByRole("link", { name: "Systèmes" }).getAttribute("href")).toBe("/images/");
  });
});

describe("navigation", () => {
  it("changes view without reloading the page and keeps the address language", async () => {
    const { container } = open("/?lang=fr");
    const root = container.firstChild;
    const pages = history.length;
    fireEvent.click(header().getByRole("link", { name: "Systèmes" }));
    expect(`${location.pathname}${location.search}`).toBe("/images/?lang=fr");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Systèmes");
    expect(document.title).toBe("Bonk : systèmes");
    expect(history.length).toBe(pages + 1);
    fireEvent.click(header().getByRole("link", { name: /^Téléchargement/ }));
    expect(`${location.pathname}${location.search}`).toBe("/install/?lang=fr");
    expect(container.firstChild).toBe(root);
  });

  it("serves the guide under /docs/, language included, with a table of contents to each section", () => {
    open("/docs/?lang=fr");
    expect(`${location.pathname}${location.search}`).toBe("/docs/?lang=fr");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Guide");
    expect(document.title).toBe("Bonk : guide");
    const contents = within(screen.getByRole("navigation", { name: "Sommaire" }));
    for (const link of contents.getAllByRole("link")) {
      const id = link.getAttribute("href")?.slice(1) ?? "";
      expect(document.getElementById(id)?.tagName).toBe("SECTION");
    }
    expect(screen.getByRole("link", { name: "page de téléchargement" }).getAttribute("href")).toBe(
      "/install/?lang=fr",
    );
    expect(screen.getByRole("link", { name: "référence des commandes" }).getAttribute("href")).toBe(
      "/commands/",
    );
  });
});
