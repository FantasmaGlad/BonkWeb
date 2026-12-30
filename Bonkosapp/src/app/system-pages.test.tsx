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
  it("puts the trail, the head, the hashes, the lookup, the choice and the texts in order", async () => {
    const { container } = open("/images/ubuntu/");
    await hashes();
    const order = [
      screen.getByRole("navigation", { name: "Breadcrumb" }),
      screen.getByRole("heading", { level: 1, name: "Ubuntu" }),
      screen.getByRole("heading", { name: images.title }),
      screen.getByRole("textbox"),
      screen.getByRole("heading", { name: "Chosen variant" }),
      screen.getByRole("heading", { name: labels.choose }),
      screen.getByRole("heading", { name: labels.verify }),
      screen.getByRole("heading", { name: labels.limits }),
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
      expect(row.textContent, id).toContain(id);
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

  it("stays the address of a system without a page", async () => {
    open("/images/?system=haiku&image=haiku");
    await screen.findByRole("article");
    expect(address()).toBe("/images/?system=haiku&image=haiku");
    expect(screen.queryByRole("heading", { name: images.title })).toBeNull();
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
