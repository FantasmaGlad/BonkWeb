import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RELEASE } from "../data/releases";
import { LANGUAGES, localized } from "../i18n/language";
import { privacyFr } from "../i18n/privacy/fr";
import { DICTIONARIES, GUIDE_TEXTS, prepareAppTests, SYSTEM_TEXTS, violations } from "../test/app";
import { hashOf } from "../test/fixtures";

prepareAppTests();

const offline = () => {
  throw new Error("offline");
};

const start = async (address: string, text = DICTIONARIES.en) => {
  const { App } = await import("./App");
  history.replaceState(null, "", address);
  return act(async () => render(<App text={text} />));
};

beforeEach(() => {
  vi.resetModules();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("a part of the site that cannot be loaded", () => {
  it.each(LANGUAGES)("leaves the hashes and the choice of a system ($code)", async ({ code }) => {
    vi.doMock(`../i18n/systems/pages/${code}.ts`, offline);
    const text = DICTIONARIES[code];
    const { container } = await start(localized("/images/ubuntu/", code), text);
    expect((await screen.findByRole("alert")).textContent).toBe(text.common.loadFailed);
    vi.doUnmock(`../i18n/systems/pages/${code}.ts`);
    await screen.findByRole("heading", { name: text.market.images.title });
    expect(screen.getByRole("heading", { level: 1, name: "Ubuntu" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: text.market.chosen })).toBeTruthy();
    expect(screen.getByRole("main").textContent).toContain(hashOf("u26arm"));
    expect(screen.getByRole("navigation", { name: "Bonk" })).toBeTruthy();
    expect(document.title).toBe("Ubuntu | Bonk");
    expect(await violations(container)).toEqual([]);
  });

  it.each(LANGUAGES)("leaves the trail and the title of a guide ($code)", async ({ code }) => {
    vi.doMock(`../i18n/guides/${code}.ts`, offline);
    const text = DICTIONARIES[code];
    const { title } = text.docs.pages.items["verify-iso"];
    const { container } = await start(localized("/docs/verify-iso/", code), text);
    expect((await screen.findByRole("alert")).textContent).toBe(text.common.loadFailed);
    vi.doUnmock(`../i18n/guides/${code}.ts`);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: text.breadcrumb })).toBeTruthy();
    expect(document.title).toBe(`${title} | Bonk`);
    expect(await violations(container)).toEqual([]);
  });

  it("leaves the steps of a guide when its film is missing", async () => {
    vi.doMock("../i18n/films/fr.ts", offline);
    const { container } = await start("/fr/docs/write-usb/", DICTIONARIES.fr);
    expect((await screen.findByRole("alert")).textContent).toBe(DICTIONARIES.fr.common.loadFailed);
    vi.doUnmock("../i18n/films/fr.ts");
    const { parts, title } = GUIDE_TEXTS.fr["write-usb"];
    expect(container.querySelectorAll("section").length).toBe(parts.length);
    expect(document.title).toBe(title);
  });

  it("leaves the downloads when the texts of the commands are missing", async () => {
    vi.doMock("../i18n/commands/es.ts", offline);
    const text = DICTIONARIES.es;
    const { container } = await start("/es/install/", text);
    expect((await screen.findByRole("alert")).textContent).toBe(text.common.loadFailed);
    vi.doUnmock("../i18n/commands/es.ts");
    expect(screen.getByRole("heading", { level: 1, name: text.install.title })).toBeTruthy();
    expect(screen.getByRole("heading", { name: text.install.sections.commands })).toBeTruthy();
    expect(document.title).toBe(text.titles.download);
    expect(await violations(container)).toEqual([]);
  });

  it.each([
    ["Releases", "/releases/", DICTIONARIES.en.titles.releases],
    [
      "ReleasePage",
      `/releases/${RELEASE.version}/`,
      DICTIONARIES.en.titles.release(RELEASE.version),
    ],
  ])("says so in place of %s, and lets the visitor go on", async (file, address, title) => {
    vi.doMock(`../features/releases/${file}.tsx`, offline);
    await start(address);
    const alert = await within(screen.getByRole("main")).findByRole("alert");
    expect(alert.textContent).toBe(DICTIONARIES.en.common.loadFailed);
    vi.doUnmock(`../features/releases/${file}.tsx`);
    expect(document.title).toBe(title);
    within(screen.getByRole("navigation", { name: "Bonk" }))
      .getByRole("link", { name: "Guide" })
      .click();
    expect(await screen.findByRole("heading", { level: 1, name: "Guide" })).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("direct arrival on a page whose texts load apart", () => {
  const { labels, systems } = SYSTEM_TEXTS.en;
  const firstRender = async (address = "/images/ubuntu/", served = false) => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", false);
    if (!served) {
      vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
    }
    history.replaceState(null, "", address);
    const root = document.createElement("div");
    root.id = "root";
    root.innerHTML = "<main>served</main>";
    document.body.append(root);
    const seen: string[] = [];
    const watch = new MutationObserver(() => seen.push(root.textContent ?? ""));
    watch.observe(root, { childList: true, subtree: true });
    await import("../main");
    await waitFor(() => expect(seen).not.toEqual([]));
    watch.disconnect();
    return { first: seen[0], root };
  };

  afterEach(() => {
    cleanup();
    document.getElementById("root")?.remove();
  });

  it("shows its texts from the first render", async () => {
    const { first } = await firstRender();
    expect(first).toContain(labels.limits);
    await waitFor(() => expect(document.title).toBe(systems.ubuntu.title));
  });

  it.each(["/images/ubuntu/", "/images/"])(
    "shows the catalog from the first render of %s",
    async (at) => {
      const { first } = await firstRender(at, true);
      expect(first).toContain("26.04.1");
    },
  );

  it("shows a filtered list without waiting for the catalog", async () => {
    const { first, root } = await firstRender("/images/?q=ubuntu", true);
    expect(first).toContain(DICTIONARIES.en.market.title);
    expect(first).not.toContain("26.04.1");
    await waitFor(() => expect(root.textContent).toContain("26.04.1"));
  });

  it("shows a guide from the first render", async () => {
    const { first } = await firstRender("/docs/multiboot-usb/");
    expect(first).toContain(GUIDE_TEXTS.en["multiboot-usb"].intro);
    await waitFor(() => expect(document.title).toBe(GUIDE_TEXTS.en["multiboot-usb"].title));
  });

  it("shows the commands of the download page from the first render", async () => {
    const { first } = await firstRender("/es/install/");
    expect(first).toContain("Resultado en JSON");
  });

  it("shows the privacy policy from the first render", async () => {
    const { first } = await firstRender("/fr/privacy/");
    expect(first).toContain(privacyFr.intro);
  });

  it("asks for the texts of the commands on the download page only", async () => {
    vi.doMock("../i18n/commands/es.ts", offline);
    const { first } = await firstRender("/es/docs/");
    expect(first).toContain(DICTIONARIES.es.docs.title);
    vi.doUnmock("../i18n/commands/es.ts");
  });

  it("still starts when its texts cannot be loaded", async () => {
    vi.doMock("../i18n/systems/pages/en.ts", offline);
    const { root } = await firstRender();
    await waitFor(() => expect(root.textContent).toContain(DICTIONARIES.en.common.loadFailed));
    vi.doUnmock("../i18n/systems/pages/en.ts");
    expect(within(root).getByRole("heading", { level: 1, name: "Ubuntu" })).toBeTruthy();
  });
});
