import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LANGUAGES, localized } from "../i18n/language";
import { DICTIONARIES, header, open, prepareAppTests, SYSTEM_TEXTS, violations } from "../test/app";
import { browseAs, CATALOG, hashOf, image, serveCatalog, UBUNTU_FIREFOX } from "../test/fixtures";
import type { CatalogImage } from "../types/catalog";

prepareAppTests();

const { labels, systems } = SYSTEM_TEXTS.en;
const { images } = DICTIONARIES.en.market;
const address = () => `${location.pathname}${location.search}${location.hash}`;
const hashes = async (title = images.title) =>
  within((await screen.findByRole("heading", { name: title })).closest("section") as HTMLElement);
const serveUbuntu = (...images: CatalogImage[]) =>
  serveCatalog({
    ...CATALOG,
    images: [...images, ...CATALOG.images.filter(({ family }) => family !== "ubuntu")],
  });

describe("page of a system", () => {
  it("puts the trail, the head, the choice, the texts, the hashes and the lookup in order", async () => {
    const { container } = open("/images/ubuntu/");
    await hashes();
    const order = [
      screen.getByRole("navigation", { name: "Breadcrumb" }),
      screen.getByRole("heading", { level: 1, name: "Ubuntu" }),
      screen.getByRole("link", { name: images.jump(6) }),
      screen.getByRole("heading", { name: "Chosen variant" }),
      screen.getByRole("link", { name: /^Download the image/ }),
      screen.getByRole("heading", { name: "Variants" }),
      screen.getByRole("heading", { name: labels.choose }),
      screen.getByRole("heading", { name: labels.verify }),
      screen.getByRole("heading", { name: labels.limits }),
      screen.getByRole("heading", { name: images.title }),
      screen.getByRole("textbox"),
      screen.getByRole("checkbox", { name: images.whole }),
      screen.getByRole("heading", { name: "26.04.1 · LTS" }),
    ];
    for (const [index, element] of order.slice(1).entries()) {
      const before = order[index] as HTMLElement;
      expect(
        before.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
        String(index),
      ).toBeTruthy();
    }
    expect(document.title).toBe(systems.ubuntu.title);
    expect(header().getByRole("link", { name: "Systems" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(await violations(container)).toEqual([]);
  });

  it("lists every image under its version, latest first, with its link and its whole hash", async () => {
    open("/images/ubuntu/");
    const list = await hashes();
    expect(list.getAllByRole("heading", { level: 3 }).map((title) => title.textContent)).toEqual([
      "26.04.1 · LTS",
      "24.04.5 · LTS",
      "20.04.6 · end of life",
    ]);
    const rows = list.getAllByRole("listitem");
    const ubuntu = CATALOG.images.filter(({ family }) => family === "ubuntu");
    expect(rows).toHaveLength(ubuntu.length);
    for (const { id, arch, url, sha256 } of ubuntu.filter((one) => one.sha256)) {
      const row = rows.find((one) => one.textContent?.includes(sha256 ?? "")) as HTMLElement;
      expect(row.textContent, id).toContain(arch);
      const code = row.querySelector("code");
      expect(row.querySelectorAll("code"), id).toHaveLength(1);
      expect(code?.childNodes, id).toHaveLength(1);
      expect(code?.textContent, id).toBe(sha256);
      const link = within(row).getByRole("link", { name: `${id}.iso` });
      expect(link.getAttribute("href")).toBe(url);
      expect(link.querySelector("bdi")?.dir).toBe("ltr");
      expect(link.querySelector("bdi")?.textContent).toBe(`${id}.iso`);
      const copy = within(row).getByRole("button", { name: `Copy the SHA-256 of ${id}` });
      expect(copy.textContent).toBe("Copy");
    }
    expect(rows.find((row) => row.textContent?.includes("u26arm"))?.textContent).toContain(
      "2.0 GB",
    );
  });

  it("folds the versions past their support, and says so for an image without a hash", async () => {
    open("/images/ubuntu/");
    const list = await hashes();
    const folded = list.getByText(images.older).closest("details") as HTMLDetailsElement;
    expect(folded.open).toBe(false);
    expect(within(folded).getAllByRole("listitem")).toHaveLength(1);
    const row = within(within(folded).getByRole("listitem"));
    expect(row.getByText(images.noHash)).toBeTruthy();
    expect(row.getByRole("link", { name: "Publisher's page" }).getAttribute("href")).toBe(
      "https://ubuntu.example/old",
    );
    expect(row.queryByRole("button")).toBeNull();
  });

  it("has no fold when every version is supported", async () => {
    open("/images/tails/");
    const list = await hashes();
    expect(list.queryByText(images.older)).toBeNull();
  });

  it("names an image whose address ends with no file name", async () => {
    serveUbuntu(image("u26", "ubuntu", "26.04", { url: "https://ubuntu.example/get?id=4" }));
    open("/images/ubuntu/");
    expect((await hashes()).getByRole("link", { name: "Download the image" })).toBeTruthy();
  });

  it("copies the whole hash", async () => {
    const writeText = vi.fn(async () => undefined);
    vi.stubGlobal("navigator", { ...navigator, language: "en", clipboard: { writeText } });
    open("/images/tails/");
    const button = (await hashes()).getByRole("button", { name: "Copy the SHA-256 of tails" });
    await act(async () => fireEvent.click(button));
    expect(writeText).toHaveBeenCalledWith(hashOf("tails"));
    expect((await hashes()).getByRole("button", { name: "Copied" })).toBe(button);
  });

  it("copies the hash of the chosen image, and says it of that image only", async () => {
    const writeText = vi.fn(async (_: string) => undefined);
    vi.stubGlobal("navigator", { ...navigator, language: "en", clipboard: { writeText } });
    open("/images/ubuntu/?image=u26");
    await hashes();
    const title = screen.getByRole("heading", { name: "Chosen variant" });
    const chosen = within(title.closest("section") as HTMLElement);
    const pick = (value: string) =>
      fireEvent.change(chosen.getByRole("combobox", { name: "Version" }), { target: { value } });
    const copy = (id: string) =>
      act(async () => fireEvent.click(chosen.getByRole("button", { name: images.copy(id) })));
    await copy("u26");
    expect(writeText).toHaveBeenLastCalledWith(hashOf("u26"));
    expect(chosen.getByRole("button", { name: "Copied" })).toBeTruthy();
    pick("u24");
    expect(chosen.getByText("desktop 24.04.5 · x86_64 · 2.0 GB")).toBeTruthy();
    expect(chosen.queryAllByText("Copied")).toEqual([]);
    writeText.mockRejectedValueOnce(new Error("denied"));
    await copy("u24");
    expect(writeText).toHaveBeenLastCalledWith(hashOf("u24"));
    expect(writeText.mock.lastCall?.[0]).toMatch(/^[0-9a-f]{64}$/);
    expect(chosen.getByText(images.copyFailed)).toBeTruthy();
    pick("u26");
    expect(chosen.queryByText(images.copyFailed)).toBeNull();
  });

  it("leads from the head to the hashes of the system, whatever its parameters", async () => {
    open("/images/ubuntu/?image=k26");
    const list = await hashes();
    const link = screen.getByRole("link", { name: images.jump(6) });
    expect(link.getAttribute("href")).toBe("#sha256");
    expect(document.getElementById("sha256")).toBe(
      list.getByRole("heading", { name: images.title }).closest("section"),
    );
  });

  it("names the chosen image, and shows its size and its hash without a fold", async () => {
    open("/images/ubuntu/");
    await hashes();
    const chosen = screen
      .getByRole("heading", { name: "Chosen variant" })
      .closest("section") as HTMLElement;
    expect(within(chosen).getByText("desktop 26.04.1 · x86_64 · 6.5 GB")).toBeTruthy();
    expect(within(chosen).getByText(hashOf("u26")).closest("details")).toBeNull();
    expect(within(chosen).getByRole("button", { name: images.copy("u26") })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /^Kubuntu/ }));
    expect(within(chosen).getByText("Kubuntu 26.04.1 · x86_64 · 2.0 GB")).toBeTruthy();
  });

  it("goes back to the chosen variant when the columns are stacked, and stays put otherwise", async () => {
    for (const stacked of [true, false]) {
      vi.stubGlobal("matchMedia", () => ({ matches: stacked }));
      open("/images/ubuntu/");
      await hashes();
      const row = screen.getByRole("button", { name: /^Kubuntu/ });
      row.focus();
      fireEvent.click(row);
      const title = screen.getByRole("heading", { name: "Chosen variant" });
      expect(document.activeElement, String(stacked)).toBe(stacked ? title : row);
      cleanup();
    }
  });

  it("says since when the file of the publisher could not be checked", async () => {
    const fields = { name: "Ubuntu", edition: "desktop", checked: "2026-12-27" };
    serveUbuntu(
      image("u26", "ubuntu", "26.04", { ...fields, status: "online" }),
      image("u24", "ubuntu", "24.04", { ...fields, status: "stale" }),
    );
    open("/images/ubuntu/?image=u26");
    const said = images.stale("December 27, 2026");
    const list = await hashes();
    expect(screen.getAllByText(said)).toHaveLength(1);
    expect(list.getByText(said).closest("li")?.textContent).toContain("u24.iso");
    cleanup();
    open("/images/ubuntu/?image=u24");
    await hashes();
    expect(screen.getAllByText(said)).toHaveLength(2);
  });

  it("keeps the chosen image and the hash in its own address", async () => {
    open("/images/ubuntu/");
    await hashes();
    const pages = history.length;
    fireEvent.click(screen.getByRole("button", { name: /^Kubuntu/ }));
    expect(address()).toBe("/images/ubuntu/?image=k26");
    expect(screen.getByRole("article").textContent).toContain(
      "bonk disk write <DISK> --image k26 --yes",
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: hashOf("tails") } });
    expect(address()).toBe(`/images/ubuntu/?image=k26#${hashOf("tails")}`);
    expect(history.length).toBe(pages);
    fireEvent.click(screen.getByRole("link", { name: "See this image" }));
    expect(address()).toBe("/images/tails/?image=tails");
    expect(await screen.findByRole("heading", { level: 1, name: "Tails" })).toBeTruthy();
    expect(document.title).toBe(systems.tails.title);
  });

  it("chooses the image for the processor asked, then for that of the machine", async () => {
    const chosen = async (address: string) => {
      open(address);
      await hashes();
      const [, name] = /--image (\S+)/.exec(screen.getByRole("article").textContent ?? "") ?? [];
      cleanup();
      return name;
    };
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    expect(await chosen("/images/ubuntu/")).toBe("u26");
    expect(await chosen("/images/ubuntu/?arch=aarch64")).toBe("u26arm");
    browseAs(UBUNTU_FIREFOX.replace("x86_64", "aarch64"), "Linux aarch64");
    expect(await chosen("/images/ubuntu/")).toBe("u26arm");
    expect(await chosen("/images/ubuntu/?arch=x86_64")).toBe("u26");
  });

  it("chooses among the images the search asked for, else among all", async () => {
    const chosen = async (address: string) => {
      open(address);
      await hashes();
      const [, name] = /--image (\S+)/.exec(screen.getByRole("article").textContent ?? "") ?? [];
      cleanup();
      return name;
    };
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    expect(await chosen("/images/ubuntu/?q=ubuntu+24.04")).toBe("u24");
    expect(await chosen("/images/ubuntu/?q=nothing")).toBe("u26");
  });

  it("goes back to the list by an ordinary link, filters kept", async () => {
    open("/images/ubuntu/?image=u26&arch=aarch64");
    await hashes();
    const trail = within(screen.getByRole("navigation", { name: "Breadcrumb" }));
    const back = trail.getByRole("link", { name: "Systems" });
    expect(back.getAttribute("href")).toBe("/images/?arch=aarch64");
    fireEvent.click(back);
    expect(screen.queryByRole("article")).toBeNull();
    expect(address()).toBe("/images/?arch=aarch64");
  });

  it("keeps the page, its parameters and its fragment from one language to another", async () => {
    open(`/fr/images/ubuntu/?image=u26arm#${hashOf("u26arm")}`);
    await hashes(DICTIONARIES.fr.market.images.title);
    for (const { code } of LANGUAGES.filter((entry) => entry.code !== "fr")) {
      expect(header().getByRole("group").innerHTML).toContain(
        `href="${localized("/images/ubuntu/", code)}?image=u26arm#${hashOf("u26arm")}"`,
      );
    }
  });

  it.each(LANGUAGES)("says its texts in the language of the page ($code)", async ({ code }) => {
    const text = SYSTEM_TEXTS[code];
    const { container } = open(localized("/images/ubuntu/", code));
    const list = await hashes(DICTIONARIES[code].market.images.title);
    const names = list.getAllByRole("button").map((button) => button.getAttribute("aria-label"));
    expect(names.every((name) => name?.includes("SHA-256"))).toBe(true);
    expect(new Set(names).size).toBe(names.length);
    expect(document.title).toBe(text.systems.ubuntu.title);
    expect(container.querySelector("article section code")?.closest("[style]")).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("keeps its title and its texts when the catalog cannot be read", async () => {
    vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
    open("/images/ubuntu/");
    expect((await screen.findByRole("alert")).textContent).toContain("cannot be read");
    expect(screen.getByRole("heading", { level: 1, name: "Ubuntu" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: labels.limits })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: images.title })).toBeNull();
  });

  it("says when the catalog has lost the system, and keeps its texts", async () => {
    serveUbuntu();
    open("/images/ubuntu/");
    expect((await screen.findByRole("alert")).textContent).toBe(
      "This system is not in the catalog.",
    );
    expect(screen.getByRole("heading", { name: labels.verify })).toBeTruthy();
  });
});

describe("former address of a system", () => {
  it.each(LANGUAGES)("leads to its page, by replacement ($code)", async ({ code }) => {
    const pages = history.length;
    const at = localized("/images/", code);
    open(`${at}?system=ubuntu`);
    expect(address()).toBe(`${at}ubuntu/`);
    await hashes(DICTIONARIES[code].market.images.title);
    expect(history.length).toBe(pages);
  });

  it("keeps the image, the other parameters and the fragment", async () => {
    const hash = hashOf("k26");
    open(`/fr/images/?system=ubuntu&image=u26arm&arch=aarch64#${hash}`);
    expect(address()).toBe(`/fr/images/ubuntu/?image=u26arm&arch=aarch64#${hash}`);
    await hashes(DICTIONARIES.fr.market.images.title);
    expect(screen.getByRole("article").textContent).toContain("--image u26arm --yes");
    expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe(hash);
  });

  it("never shows the list on the way", async () => {
    const seen: string[] = [];
    const watch = new MutationObserver((changes) => {
      for (const node of changes.flatMap(({ addedNodes }) => [...addedNodes])) {
        seen.push(node.textContent ?? "");
      }
    });
    watch.observe(document.body, { childList: true, subtree: true });
    open("/images/?system=ubuntu");
    await hashes();
    watch.disconnect();
    expect(seen.join("\n")).toContain(images.title);
    expect(seen.join("\n")).not.toContain("Official links and SHA-256 hashes");
  });

  it("is followed too when it comes from the history", async () => {
    open("/images/");
    await screen.findByRole("link", { name: /^Ubuntu/ });
    act(() => history.pushState(null, "", "/images/?system=tails"));
    act(() => void dispatchEvent(new PopStateEvent("popstate")));
    await waitFor(() => expect(address()).toBe("/images/tails/"));
  });

  it("stays the address of a system without a page, its hashes included", async () => {
    const scroll = vi.fn();
    vi.stubGlobal("scrollTo", scroll);
    open("/images/?system=haiku&image=haiku");
    await screen.findByRole("article");
    expect(address()).toBe("/images/?system=haiku&image=haiku");
    expect((await hashes()).getByText(hashOf("haiku"))).toBeTruthy();
    expect(scroll).toHaveBeenCalled();
    const trail = within(screen.getByRole("navigation", { name: "Breadcrumb" }));
    fireEvent.click(trail.getByRole("link", { name: "Systems" }));
    expect(address()).toBe("/images/");
    expect(screen.queryByRole("article")).toBeNull();
  });
});

describe("links to a system", () => {
  it("lead to its page from the list and from the home page", async () => {
    open("/fr/images/");
    const card = await screen.findByRole("link", { name: /^Ubuntu/ });
    expect(card.getAttribute("href")).toBe("/fr/images/ubuntu/");
    expect(screen.getByRole("link", { name: /^Haiku/ }).getAttribute("href")).toBe(
      "/fr/images/?system=haiku",
    );
    cleanup();
    open("/fr/");
    const home = await screen.findByRole("link", { name: /^Ubuntu.*26\.04/ });
    expect(home.getAttribute("href")).toBe("/fr/images/ubuntu/");
    expect(screen.getByRole("link", { name: /^Haiku/ }).getAttribute("href")).toBe(
      "/fr/images/?system=haiku",
    );
  });
});
