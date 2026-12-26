import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEEP_LINK } from "../data/platforms";
import { RELEASE } from "../data/releases";
import { bonkLink } from "../features/marketplace/hooks/useBonkLink";
import { open, prepareAppTests, violations } from "../test/app";
import { CATALOG, hashOf, image, serveCatalog } from "../test/fixtures";
import type { CatalogImage } from "../types/catalog";

prepareAppTests();

describe("systems", () => {
  const opened = async (at: string) => {
    const view = open(at);
    await screen.findByRole("heading", { level: 2, name: /^(?:Chosen variant|Variante choisie)$/ });
    return { ...view, page: screen.getByRole("article") };
  };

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
    expect(card.getAttribute("href")).toBe("/images/tails/?category=privacy");
    fireEvent.click(screen.getByRole("link", { name: /^All\d/ }));
    fireEvent.click(screen.getByRole("link", { name: /^Exotic/ }));
    expect(screen.getByRole("link", { name: /^Haiku/ }).getAttribute("href")).toBe(
      "/images/?category=exotic&system=haiku",
    );
  });

  it("shows the version, memory and drive on the card, as text", async () => {
    open("/fr/images/");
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
    open("/images/ubuntu/");
    expect(await screen.findByText("Not affiliated with Canonical")).toBeTruthy();
  });

  it("opens a system page and updates size, hash and command", async () => {
    const { container } = open("/images/");
    fireEvent.click(await screen.findByRole("link", { name: /^Ubuntu/ }));
    expect(location.pathname).toBe("/images/ubuntu/");
    const page = await screen.findByRole("article");
    expect(within(page).getByRole("heading", { level: 1, name: "Ubuntu" })).toBeTruthy();
    const read = () => page.textContent ?? "";
    expect(read()).toContain("bonk disk write <DISK> --image u26 --yes");
    expect(read()).toContain("6,482,409,472 bytes (6.5 GB)");
    expect(within(page).getByRole("link", { name: /^Download the image/ })).toBeTruthy();
    const button = within(page).queryByRole("link", { name: "Open in Bonk" });
    if (bonkLink("u26", RELEASE.version, DEEP_LINK)) {
      expect(button?.getAttribute("href")).toBe("bonk://install/u26");
      expect(read()).not.toContain("Needs Bonk");
    } else {
      expect(button).toBeNull();
    }
    expect(await violations(container)).toEqual([]);

    fireEvent.change(within(page).getByRole("combobox", { name: "Architecture" }), {
      target: { value: "aarch64" },
    });
    expect(location.search).toBe("?image=u26arm");
    expect(read()).toContain("--image u26arm --yes");
    expect(read()).toContain(hashOf("u26arm"));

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
    expect(`${location.pathname}${location.search}`).toBe("/images/");
  });

  it("reopens a page from the address, end-of-life version included", async () => {
    const { page } = await opened("/images/ubuntu/?image=u20");
    const chosen = within(page).getByRole("heading", { name: "Chosen variant" }).parentElement;
    expect(
      within(chosen as HTMLElement).getByRole("link", { name: "Publisher's page" }),
    ).toBeTruthy();
    expect(page.textContent).not.toContain("bonk disk write");
  });

  it("flags an image that does not boot from a drive and gives the command that burns it", async () => {
    const { page } = await opened("/fr/images/fedora/");
    expect(page.textContent).toContain("Disque optique ou machine virtuelle seulement");
    expect(page.textContent).not.toContain("bonk disk write");
    expect(page.textContent).toContain("bonk burn <DRIVE> --image f44 --yes");
    expect(page.textContent).toContain(
      "Remplacez <DRIVE> par un identifiant donné par bonk disk list.",
    );
    expect(within(page).getByRole("link", { name: "Obtenir d'abord Bonk" })).toBeTruthy();
    expect(within(page).queryByRole("link", { name: /Bonk pour l'écrire/ })).toBeNull();
    expect(page.textContent).toContain(
      "le fichier n'a pas de table de partitions pour une clé USB",
    );
  });

  const openOptical = async (fields: Partial<CatalogImage>) => {
    serveCatalog({
      ...CATALOG,
      images: [
        image("optical", "haiku", "1", { usb_boot: false, media: "optical", ...fields }),
        ...CATALOG.images.filter(({ family }) => family !== "haiku"),
      ],
    });
    const { container } = open("/images/?system=haiku");
    return { container, page: await screen.findByRole("article") };
  };

  it("gives the write command of an image Bonk writes in hybrid mode, and states its route once", async () => {
    const note =
      "Hash computed from the publisher's file. No USB disk boot of its own: Bonk writes it as a hybrid image, which starts in UEFI only.";
    const { container, page } = await openOptical({ hybrid: true, note });
    expect(page.textContent).toContain("bonk disk write <DISK> --image optical --yes");
    expect(page.textContent).toContain("Starts in UEFI only, from a USB drive");
    expect(page.textContent).not.toContain("No USB disk boot of its own");
    expect(page.textContent).toContain("Hash computed from the publisher's file.");
    expect(page.textContent).not.toContain("Optical disc or virtual machine only");
    expect(await violations(container)).toEqual([]);
  });

  it("states once that an image is for a disc, with the reason the catalog gives", async () => {
    const note = "CD, DVD or virtual machine only: the file has no partition table for a USB disk.";
    const { container, page } = await openOptical({ note });
    expect(page.querySelector(".notice")?.textContent).toBe(note);
    expect(page.textContent).not.toContain("this file does not boot from a USB drive");
    expect(page.textContent).toContain("bonk burn <DRIVE> --image optical --yes");
    expect(
      within(page).getByRole("link", { name: "Burn a CD, DVD or BD" }).getAttribute("href"),
    ).toBe("/docs/#burn");
    expect(within(page).queryByRole("link", { name: "Open in Bonk" })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("sends to a vault an image that starts from one, and states its route once", async () => {
    const note = "No USB disk boot of its own: starts from a Bonk vault (bonk vault add).";
    const { container, page } = await openOptical({ vault: true, note });
    expect(page.textContent).toContain("bonk vault add <DISK> --image optical --yes");
    expect(page.textContent).toContain("Starts from a Bonk vault, a USB drive that carries");
    expect(page.textContent).not.toContain("No USB disk boot of its own");
    expect(page.textContent).not.toContain("bonk disk write");
    expect(page.textContent).not.toContain("Optical disc or virtual machine only");
    expect(within(page).queryByRole("link", { name: "Open in Bonk" })).toBeNull();
    expect(
      within(page).getByRole("link", { name: "Several systems on one drive" }).getAttribute("href"),
    ).toBe("/docs/#vault");
    expect(await violations(container)).toEqual([]);
  });

  it("puts no desktop heading over a system whose catalog entries state none", async () => {
    const { page } = await opened("/images/tails/");
    expect(within(page).queryByRole("heading", { name: "With a desktop" })).toBeNull();
    expect(within(page).queryByRole("heading", { name: "Desktop not stated" })).toBeNull();
    expect(within(page).getByRole("button", { name: /^USB image/ })).toBeTruthy();
  });

  it("says when the requested system does not exist", async () => {
    open("/images/?system=absent");
    expect(await screen.findByText("This system is not in the catalog.")).toBeTruthy();
  });
});
