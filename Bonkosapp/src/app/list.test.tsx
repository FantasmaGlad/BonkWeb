import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { LANGUAGES, localized } from "../i18n/language";
import { DICTIONARIES, open, prepareAppTests, violations } from "../test/app";
import { CATALOG, hashOf, image, serveCatalog } from "../test/fixtures";

prepareAppTests();

const { market, processors, common } = DICTIONARIES.en;
const address = () => `${location.pathname}${location.search}`;
const ready = () => screen.findByRole("link", { name: /^Ubuntu/ });
const names = (root: HTMLElement) =>
  [...root.querySelectorAll("li strong")].map((name) => name.textContent);
const cards = () => names(screen.getByRole("main"));
const results = () => document.getElementById("results") as HTMLElement;
const search = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: market.search });
const type = (value: string) => fireEvent.change(search(), { target: { value } });
const category = (name: RegExp) => within(aside()).getByRole("link", { name });
const aside = () => screen.getByRole("complementary");
const pick = (name: string, value: string) =>
  fireEvent.change(within(aside()).getByRole("combobox", { name }), { target: { value } });
const chip = (name: string) => screen.queryByRole("button", { name: market.remove(name) });
const onScreen = (wide: boolean) => {
  const listeners = new Set<() => void>();
  const media = {
    matches: wide,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal("matchMedia", () => media);
  return (matches: boolean) => {
    media.matches = matches;
    act(() => {
      for (const listener of listeners) listener();
    });
  };
};

const TEMPLE = { id: "templeos", name: "TempleOS", icon: "", category: "independent" };
const serveArchive = () =>
  serveCatalog({
    families: [...CATALOG.families, { ...TEMPLE, uses: ["exotic"] }],
    images: [...CATALOG.images, image("temple", "templeos", "5.03", { channel: "archive" })],
  });

beforeEach(() => void onScreen(true));

describe("list of the systems", () => {
  it("opens on every system in the order of the site, and says how many", async () => {
    const { container } = open("/images/");
    await ready();
    expect(cards()).toEqual(["Ubuntu", "Fedora", "Tails", "Haiku"]);
    expect(results().textContent).toBe(common.stats(4, 9));
    expect(screen.queryByRole("heading", { name: market.archives })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("leaves a category opened in a new tab to the browser", async () => {
    open("/images/");
    await ready();
    expect(fireEvent.click(category(/^Office/), { ctrlKey: true })).toBe(true);
    expect(address()).toBe("/images/");
  });

  it("filters by category and by list, with the count each choice leaves", async () => {
    const { container } = open("/images/");
    await ready();
    fireEvent.click(category(/^Office/));
    expect(category(/^Office/).getAttribute("aria-current")).toBe("true");
    expect(category(/^Office/).textContent).toContain("2");
    expect(cards()).toEqual(["Ubuntu", "Fedora"]);
    expect(results().textContent).toBe(market.results(2));
    const arch = within(aside()).getByRole("combobox", { name: market.arch });
    expect([...arch.querySelectorAll("option")].map((option) => option.textContent)).toEqual([
      market.any,
      `${processors.names.aarch64} (1)`,
      `${processors.names.x86_64} (2)`,
    ]);
    pick(market.arch, "aarch64");
    expect(address()).toBe("/images/?category=office&arch=aarch64");
    expect(cards()).toEqual(["Ubuntu"]);
    expect(within(aside()).queryByRole("link", { name: /^Privacy/ })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("keeps a choice that leaves nothing in sight, and offers the two ways out", async () => {
    open("/images/?category=gaming&q=ubuntu");
    await screen.findByText(market.noMatch);
    expect(category(/^Gaming/).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("button", { name: market.clear })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: market.searchAll }));
    expect(address()).toBe("/images/?q=ubuntu");
    expect(cards()).toEqual(["Ubuntu"]);
    type("nothing at all");
    expect(screen.queryByRole("button", { name: market.searchAll })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: market.clear }));
    expect(address()).toBe("/images/");
    expect(document.activeElement).toBe(results());
    expect(cards()).toHaveLength(4);
  });

  it("writes a choice as a step of the history, and a search in place", async () => {
    open("/images/");
    await ready();
    const pages = history.length;
    type("u");
    type("ub");
    expect(address()).toBe("/images/?q=ub");
    expect(history.length).toBe(pages);
    type("");
    fireEvent.click(category(/^Office/));
    pick(market.base, "fedora");
    expect(history.length).toBe(pages + 2);
    expect(cards()).toEqual(["Fedora"]);
    act(() => history.back());
    await waitFor(() => expect(address()).toBe("/images/?category=office"));
    await waitFor(() => expect(cards()).toEqual(["Ubuntu", "Fedora"]));
    act(() => history.back());
    await waitFor(() => expect(address()).toBe("/images/"));
    await waitFor(() => expect(cards()).toHaveLength(4));
  });

  it("adds nothing to the history when the active choice is clicked again", async () => {
    history.pushState(null, "", "/");
    open("/images/?category=office");
    await ready();
    const all = new RegExp(`^${market.allCategories}`);
    const pages = history.length;
    fireEvent.click(category(/^Office/));
    expect(history.length).toBe(pages);
    expect(address()).toBe("/images/?category=office");
    fireEvent.click(category(all));
    expect(history.length).toBe(pages + 1);
    fireEvent.click(category(all));
    expect(history.length).toBe(pages + 1);
    expect(cards()).toHaveLength(4);
  });

  it("comes back to its first systems after a choice, unless they are in sight", async () => {
    const shown = vi.fn();
    HTMLElement.prototype.scrollIntoView = function scrolled(this: HTMLElement) {
      shown(this.id, cards());
    };
    onTestFinished(() => void Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView"));
    open("/images/?category=office&base=ubuntu&arch=x86_64");
    await ready();
    const top = vi.spyOn(
      document.getElementById("systems") as HTMLElement,
      "getBoundingClientRect",
    );
    top.mockReturnValue({ top: 40 } as DOMRect);
    fireEvent.click(category(/^Server/));
    expect(shown).not.toHaveBeenCalled();
    top.mockReturnValue({ top: -900 } as DOMRect);
    pick(market.base, "");
    fireEvent.click(category(/^Office/));
    fireEvent.click(chip(processors.names.x86_64) as HTMLElement);
    pick(market.arch, "x86_64");
    fireEvent.click(screen.getByRole("button", { name: market.clear }));
    expect(shown.mock.calls).toEqual([
      ["systems", ["Ubuntu"]],
      ["systems", ["Ubuntu", "Fedora"]],
      ["systems", ["Ubuntu", "Fedora"]],
      ["systems", ["Ubuntu", "Fedora"]],
      ["systems", ["Ubuntu", "Fedora", "Tails", "Haiku"]],
    ]);
  });

  it("finds a system by the name of its use", async () => {
    open("/fr/images/?q=exotique");
    await waitFor(() => expect(cards()).toEqual(["Haiku"]));
  });

  it("gathers under Archives the systems without a supported version, filters included", async () => {
    serveArchive();
    const { container } = open("/images/");
    await ready();
    const archives = () =>
      screen.getByRole("heading", { name: market.archives }).closest("section") as HTMLElement;
    expect(names(archives())).toEqual(["TempleOS"]);
    expect(archives().textContent).toContain(market.archivesNote);
    expect(cards()).toEqual(["Ubuntu", "Fedora", "Tails", "Haiku", "TempleOS"]);
    expect(await violations(container)).toEqual([]);
    fireEvent.click(category(/^Exotic/));
    expect(cards()).toEqual(["Haiku", "TempleOS"]);
    fireEvent.click(category(/^Privacy/));
    expect(screen.queryByRole("heading", { name: market.archives })).toBeNull();
  });

  it("does not archive a supported system when the filter keeps only its old images", async () => {
    serveCatalog({
      ...CATALOG,
      images: CATALOG.images.map((one) => (one.id === "u20" ? { ...one, arch: "i686" } : one)),
    });
    open("/images/?arch=i686");
    await ready();
    expect(screen.queryByRole("heading", { name: market.archives })).toBeNull();
  });
});

describe("active filters", () => {
  it("are taken away one by one, the focus on the next, then on the results", async () => {
    open("/images/?category=office&arch=x86_64&base=ubuntu");
    await ready();
    const office = chip("Office and everyday") as HTMLElement;
    expect(office.textContent).toContain("Office and everyday");
    fireEvent.click(office);
    expect(address()).toBe("/images/?arch=x86_64&base=ubuntu");
    expect(document.activeElement).toBe(chip(processors.names.x86_64));
    fireEvent.click(chip("Ubuntu") as HTMLElement);
    expect(document.activeElement).toBe(results());
    expect(address()).toBe("/images/?arch=x86_64");
    expect(screen.queryByRole("button", { name: market.clear })).toBeNull();
  });

  it("are all taken away at once from two on", async () => {
    open("/images/?category=office&base=ubuntu");
    await ready();
    fireEvent.click(screen.getByRole("button", { name: market.clear }));
    expect(address()).toBe("/images/");
    expect(chip("Ubuntu")).toBeNull();
    expect(document.activeElement).toBe(results());
  });
});

describe("clearing everything", () => {
  it.each([
    ["a name", "ubuntu"],
    ["a hash", hashOf("u26arm")],
    ["a refused hash", "1f2e3d4c5b6a79880123"],
  ])("empties the field of %s too", async (_, typed) => {
    open("/images/?category=office&arch=x86_64");
    await ready();
    type(typed);
    expect(search().value).toBe(typed);
    fireEvent.click(screen.getByRole("button", { name: market.clear }));
    expect(search().value).toBe("");
    expect(search().getAttribute("aria-invalid")).toBeNull();
    expect(`${address()}${location.hash}`).toBe("/images/");
    expect(cards()).toHaveLength(4);
  });

  it("empties it from the list without a match too", async () => {
    open("/images/?category=gaming&base=ubuntu");
    await screen.findByText(market.noMatch);
    type("1f2e3d4c5b6a79880123");
    const clear = screen.getAllByRole("button", { name: market.clear }).at(-1);
    fireEvent.click(clear as HTMLElement);
    expect(search().value).toBe("");
    expect(address()).toBe("/images/");
  });
});

describe("menu", () => {
  const button = () =>
    screen.getByRole("button", {
      name: new RegExp(`^(?:${market.menuOpen}|${market.menuHide})$`),
    });
  const drawer = () => screen.queryByRole("dialog");
  const settled = () => waitFor(() => expect(history.state).toBeNull());

  it("folds the column on a large screen, for as long as the page lives", async () => {
    open("/images/");
    await ready();
    expect(button().textContent).toBe(market.menuHide);
    expect(button().getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(button());
    expect(button().textContent).toBe(market.menuOpen);
    expect(button().getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector("aside")?.hidden).toBe(true);
    cleanup();
    open("/images/");
    await ready();
    expect(button().getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button());
    expect(aside().hidden).toBe(false);
    expect(localStorage.length).toBe(0);
    expect(address()).toBe("/images/");
  });

  it("opens over the page on a small one, and a category leads to the results", async () => {
    onScreen(false);
    const { container } = open("/images/");
    await ready();
    expect(button().getAttribute("aria-haspopup")).toBe("dialog");
    expect(button().getAttribute("aria-expanded")).toBeNull();
    expect(drawer()).toBeNull();
    button().focus();
    fireEvent.click(button());
    const shown = within(drawer() as HTMLElement);
    expect(shown.getByRole("heading", { name: market.menuOpen })).toBeTruthy();
    expect(await violations(container)).toEqual([]);
    fireEvent.change(shown.getByRole("combobox", { name: market.base }), {
      target: { value: "ubuntu" },
    });
    expect(shown.getByRole("button", { name: market.menuShow(1) })).toBeTruthy();
    fireEvent.click(shown.getByRole("link", { name: /^Office/ }));
    expect(drawer()).toBeNull();
    expect(document.activeElement).toBe(results());
    expect(address()).toBe("/images/?base=ubuntu&category=office");
  });

  it("gives the focus back to its button, and closes when the screen grows", async () => {
    const resize = onScreen(false);
    open("/images/");
    await ready();
    const ways = [
      () => fireEvent.click(screen.getByRole("button", { name: market.menuClose })),
      () => fireEvent.click(screen.getByRole("button", { name: market.menuShow(4) })),
      () => fireEvent.click(drawer() as HTMLElement),
      () => resize(true),
    ];
    for (const close of ways) {
      button().focus();
      fireEvent.click(button());
      expect(drawer()).toBeTruthy();
      close();
      expect(drawer()).toBeNull();
      expect(document.activeElement).toBe(button());
    }
    await settled();
  });

  const close = () => fireEvent.click(screen.getByRole("button", { name: market.menuClose }));

  it("is closed first by Back, the page and its choices kept", async () => {
    onScreen(false);
    open("/images/?category=office");
    await ready();
    fireEvent.click(button());
    act(() => history.back());
    await waitFor(() => expect(drawer()).toBeNull());
    expect(address()).toBe("/images/?category=office");
    fireEvent.click(button());
    const base = within(drawer() as HTMLElement).getByRole("combobox", { name: market.base });
    fireEvent.change(base, { target: { value: "ubuntu" } });
    expect(drawer()).toBeTruthy();
    act(() => history.back());
    await waitFor(() => expect(drawer()).toBeNull());
    expect(address()).toBe("/images/?category=office&base=ubuntu");
    act(() => history.back());
    await waitFor(() => expect(address()).toBe("/images/?category=office"));
    await waitFor(() => expect(cards()).toEqual(["Ubuntu", "Fedora"]));
  });

  it("leaves no step behind it in the history, however it is closed", async () => {
    onScreen(false);
    open("/images/");
    await ready();
    act(() => history.pushState(null, "", "/images/?category=office"));
    act(() => void dispatchEvent(new PopStateEvent("popstate")));
    for (const again of [false, true]) {
      fireEvent.click(button());
      close();
      if (again) {
        fireEvent.click(button());
        close();
      }
      await settled();
      expect(address()).toBe("/images/?category=office");
    }
    fireEvent.click(button());
    const pages = history.length;
    fireEvent.click(screen.getByRole("link", { name: /^Server/ }));
    expect(drawer()).toBeNull();
    expect(history.length).toBe(pages);
    expect(address()).toBe("/images/?category=server");
    for (const before of ["/images/?category=office", "/images/"]) {
      act(() => history.back());
      await waitFor(() => expect(address()).toBe(before));
    }
  });

  it("is skipped by a link to the systems", async () => {
    open("/images/");
    await ready();
    const link = within(aside()).getByRole("link", { name: market.menuSkip });
    const target = document.querySelector(link.getAttribute("href") ?? "");
    expect(target?.getAttribute("tabindex")).toBe("-1");
    expect(names(target as HTMLElement)).toHaveLength(4);
  });

  it.each(LANGUAGES)("speaks the language of the page ($code)", async ({ code }) => {
    onScreen(false);
    const text = DICTIONARIES[code].market;
    const { container } = open(`${localized("/images/", code)}?category=office&arch=x86_64`);
    await ready();
    fireEvent.click(screen.getByRole("button", { name: text.menuOpen }));
    expect(screen.getByRole("button", { name: text.menuShow(2) })).toBeTruthy();
    expect(screen.getByRole("list", { name: text.active })).toBeTruthy();
    expect(await violations(container)).toEqual([]);
  });
});
