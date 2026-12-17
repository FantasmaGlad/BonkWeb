import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEEP_LINK } from "../data/platforms";
import { RELEASE } from "../data/releases";
import { bonkLink } from "../features/marketplace/hooks/useBonkLink";
import { open, prepareAppTests, violations } from "../test/app";
import { CATALOG, serveCatalog } from "../test/fixtures";

prepareAppTests();

describe("systems", () => {
  const cards = () =>
    within(screen.getByRole("main"))
      .getAllByRole("listitem")
      .map((item) => item.querySelector("strong")?.textContent)
      .filter(Boolean);

  it("filters by category, writes the address and offers to clear when nothing is left", async () => {
    const { container } = open("/images/");
    await screen.findByRole("link", { name: /^Ubuntu/ });
    expect(await violations(container)).toEqual([]);
    const rail = within(screen.getByRole("navigation", { name: "Categories" }));
    fireEvent.click(rail.getByRole("link", { name: /^Privacy/ }));
    expect(rail.getByRole("link", { name: /^Privacy/ }).getAttribute("aria-current")).toBe("true");
    expect(cards()).toEqual(["Tails"]);
    expect(location.search).toBe("?category=privacy");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "ubuntu" } });
    expect(screen.getByText("No system matches these filters.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(cards()).toEqual(["Fedora", "Haiku", "Tails", "Ubuntu"]);
    fireEvent.change(screen.getByRole("combobox", { name: "Available memory" }), {
      target: { value: "4096" },
    });
    expect(cards()).toEqual(["Tails", "Fedora", "Haiku"]);
    expect(
      screen.getByRole("heading", { name: "Minimum memory not stated by the publisher" }),
    ).toBeTruthy();
    expect(location.search).toBe("?ram=4096");
    fireEvent.change(screen.getByRole("combobox", { name: "Available memory" }), {
      target: { value: "" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Base" }), {
      target: { value: "debian" },
    });
    expect(cards()).toEqual(["Tails"]);
    expect(location.search).toBe("?base=debian");
  });

  it("links each card to its system page, filters kept in the address", async () => {
    open("/images/?category=privacy");
    const card = await screen.findByRole("link", { name: /^Tails/ });
    expect(card.getAttribute("href")).toBe("/images/?category=privacy&system=tails");
  });

  it("shows the version, memory and drive on the card, as text", async () => {
    open("/images/?lang=fr");
    const card = await screen.findByRole("link", { name: /^Ubuntu/ });
    expect(card.textContent).toContain("26.04.1 · LTS");
    expect(card.textContent).toContain("aarch64 · x86_64 · 6 Go de RAM · clé de 2 Go");
  });

  it("says that a third-party version is not tied to the original publisher", async () => {
    serveCatalog({
      ...CATALOG,
      families: CATALOG.families.map((family) =>
        family.id === "ubuntu" ? { ...family, not_affiliated_with: "Canonical" } : family,
      ),
    });
    open("/images/?system=ubuntu");
    expect(await screen.findByText("Not affiliated with Canonical")).toBeTruthy();
  });

  it("opens a system page and updates size, hash and command", async () => {
    const { container } = open("/images/");
    fireEvent.click(await screen.findByRole("link", { name: /^Ubuntu/ }));
    expect(location.search).toBe("?system=ubuntu");
    const page = screen.getByRole("article");
    expect(within(page).getByRole("heading", { level: 1, name: "Ubuntu" })).toBeTruthy();
    const read = () => page.textContent ?? "";
    expect(read()).toContain("bonk disk write <DISK> --image u26 --yes");
    expect(read()).toContain("6,482,409,472 bytes (6.5 GB)");
    expect(within(page).getByRole("link", { name: /^Download the image/ })).toBeTruthy();
    const button = within(page).queryByRole("link", { name: "Open in Bonk" });
    if (bonkLink("u26", RELEASE.version, DEEP_LINK)) {
      expect(button?.getAttribute("href")).toBe("bonk://install/u26");
      expect(read()).toContain(`Needs Bonk ${DEEP_LINK.since} or later.`);
    } else {
      expect(button).toBeNull();
    }
    expect(await violations(container)).toEqual([]);

    fireEvent.change(within(page).getByRole("combobox", { name: "Architecture" }), {
      target: { value: "aarch64" },
    });
    expect(location.search).toBe("?system=ubuntu&image=u26arm");
    expect(read()).toContain("--image u26arm --yes");
    expect(read()).toContain("u26arm".padEnd(64, "0"));

    fireEvent.click(within(page).getByRole("button", { name: /^Kubuntu/ }));
    expect(read()).toContain("--image k26 --yes");
    expect(
      within(page)
        .getByRole("button", { name: /^Kubuntu/ })
        .getAttribute("aria-pressed"),
    ).toBe("true");

    const trail = within(page).getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getByText("Ubuntu").getAttribute("aria-current")).toBe("page");
    fireEvent.click(within(trail).getByRole("link", { name: "Systems" }));
    expect(screen.queryByRole("article")).toBeNull();
    expect(location.search).toBe("");
  });

  it("reopens a page from the address, end-of-life version included", async () => {
    open("/images/?system=ubuntu&image=u20");
    const page = await screen.findByRole("article");
    expect(within(page).getByRole("link", { name: "Publisher's page" })).toBeTruthy();
    expect(page.textContent).not.toContain("bonk disk write");
  });

  it("flags an image that does not boot from a drive and gives no command for it", async () => {
    open("/images/?system=fedora&lang=fr");
    const page = await screen.findByRole("article");
    expect(page.textContent).toContain("Disque optique ou machine virtuelle seulement");
    expect(page.textContent).not.toContain("bonk disk write");
    expect(within(page).queryByRole("link", { name: /Bonk pour l'écrire/ })).toBeNull();
  });

  it("says when the requested system does not exist", async () => {
    open("/images/?system=absent");
    expect(await screen.findByText("This system is not in the catalog.")).toBeTruthy();
  });
});
