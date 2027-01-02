import { act, createEvent, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LANGUAGES, type Language, localized } from "../i18n/language";
import { DICTIONARIES, header, open, prepareAppTests, violations } from "../test/app";
import { CATALOG, hashOf, serveCatalog } from "../test/fixtures";

prepareAppTests();

const KNOWN = hashOf("u26arm");
const UNKNOWN = "ab".repeat(32);
const texts = (code: Language) => DICTIONARIES[code].market.hash;
const en = texts("en");

const box = (name: string) => screen.getByRole<HTMLTextAreaElement>("textbox", { name });
const field = (code: Language = "en") => box(DICTIONARIES[code].market.search);
const pageField = () => box(en.label);
const region = (container: HTMLElement) =>
  container.querySelector('main [aria-live="polite"]') as HTMLElement;
const type = (value: string) => fireEvent.change(field(), { target: { value } });
const address = () => `${location.pathname}${location.search}${location.hash}`;
const ready = () => screen.findByRole("link", { name: /^Ubuntu/ });

const opened = async (at: string) => {
  const view = open(at);
  await ready();
  return { ...view, answer: () => region(view.container) };
};

describe("looking up a hash", () => {
  it("shares the field of the search, with an empty live region from the first render", async () => {
    const { container } = open("/images/");
    expect(screen.getAllByRole("textbox")).toEqual([field()]);
    expect(field().getAttribute("aria-invalid")).toBeNull();
    for (const [name, value] of [
      ["spellcheck", "false"],
      ["autocorrect", "off"],
      ["autocapitalize", "off"],
      ["autocomplete", "off"],
      ["enterkeyhint", "search"],
      ["dir", null],
    ]) {
      expect(field().getAttribute(name as string), name as string).toBe(value);
    }
    expect(region(container).textContent).toBe("");
    await ready();
    expect(region(container).textContent).toBe("");
  });

  it("names the image of a pasted SHA256SUMS line and links to it", async () => {
    const { container, answer } = await opened("/images/");
    type(`${KNOWN.toUpperCase()} *ubuntu.iso\n`);
    expect(answer().textContent).toContain(en.known);
    expect(answer().querySelector("bdi")?.textContent).toBe("Ubuntu 26.04.1 · desktop · aarch64");
    expect(answer().querySelector("code")?.textContent).toBe("u26arm");
    expect(within(answer()).getByRole("link", { name: en.official }).getAttribute("href")).toBe(
      "https://ubuntu.example/u26arm.iso",
    );
    const link = within(answer()).getByRole("link", { name: en.view });
    expect(link.getAttribute("href")).toBe("/images/ubuntu/?image=u26arm");
    expect(await violations(container)).toEqual([]);
    fireEvent.click(link);
    expect(address()).toBe("/images/ubuntu/?image=u26arm");
    expect((await screen.findByRole("article")).textContent).toContain("--image u26arm --yes");
    expect(pageField().value).toBe("");
  });

  it("keeps a pasted line in view, without the line break that ends it", async () => {
    await opened("/images/");
    type(`${KNOWN}  ubuntu.iso\r\n`);
    expect(field().value).toBe(`${KNOWN}  ubuntu.iso`);
    type("1f2e ");
    expect(field().value).toBe("1f2e ");
  });

  it("shows the hash alone when it comes from an output of several lines", async () => {
    const { answer } = await opened("/images/");
    type(`SHA256 hash of ubuntu.iso:\n${KNOWN}\nCertUtil: done.`);
    expect(field().value).toBe(KNOWN);
    expect(answer().textContent).toContain(en.known);
    type(`${KNOWN}  a.iso\n${UNKNOWN}  b.iso`);
    expect(field().value).toBe(`${KNOWN}  a.iso\n${UNKNOWN}  b.iso`);
    expect(answer().textContent).toBe(en.invalid);
  });

  it("names no image when the text compares two hashes", async () => {
    const { answer } = await opened("/images/");
    const typed = `got: ${UNKNOWN},\nexpected: ${KNOWN}`;
    type(typed);
    expect(answer().textContent).toBe(en.invalid);
    expect(field().value).toBe(typed);
    expect(address()).toBe("/images/");
  });

  it("names the image whatever the case of its letters, in the catalog as in the field", async () => {
    const hash = "1F2e3D4c5B6a79880123456789AbCdEf".repeat(2);
    const [first, ...rest] = CATALOG.images;
    serveCatalog({ ...CATALOG, images: [{ ...first, sha256: hash }, ...rest] });
    const { answer } = await opened("/images/");
    for (const typed of [hash, hash.toLowerCase(), hash.toUpperCase()]) {
      type("");
      type(typed);
      expect(answer().querySelector("code")?.textContent, typed).toBe(first?.id);
      expect(location.hash).toBe(`#${hash.toLowerCase()}`);
    }
  });

  it("keeps a text too long to be a hash in the field, and refuses it", async () => {
    const { answer } = await opened("/images/");
    const long = `${KNOWN}  ${"a".repeat(100_000)}`;
    type(long);
    expect(field().value).toBe(long);
    expect(answer().textContent).toBe(en.invalid);
    expect(address()).toBe("/images/");
    type(KNOWN);
    expect(answer().textContent).toContain(en.known);
  });

  it("gives the publisher's page when an image has no direct link", async () => {
    const [first, ...rest] = CATALOG.images;
    if (!first) throw new Error("no image");
    const { url: _, ...image } = { ...first, official_page: "https://official.example/" };
    serveCatalog({ ...CATALOG, images: [image, ...rest] });
    const { answer } = await opened("/images/");
    type(image.sha256 ?? "");
    expect(within(answer()).getByRole("link", { name: en.official }).getAttribute("href")).toBe(
      "https://official.example/",
    );
  });

  it("leaves out the edition an image does not have", async () => {
    const { answer } = await opened("/images/");
    type(hashOf("k26"));
    expect(answer().querySelector("bdi")?.textContent).toBe("Kubuntu 26.04.1 · x86_64");
  });

  it("says that a hash is unknown, or that the text is not a SHA-256", async () => {
    const { container, answer } = await opened("/images/");
    type(UNKNOWN);
    expect(answer().textContent).toBe(en.unknown);
    expect(field().getAttribute("aria-invalid")).toBeNull();
    expect(await violations(container)).toEqual([]);
    type(UNKNOWN.slice(1));
    expect(answer().textContent).toBe(en.invalid);
    expect(field().getAttribute("aria-invalid")).toBe("true");
    expect(field().getAttribute("aria-errormessage")).toBe(answer().id);
    expect(await violations(container)).toEqual([]);
  });

  it("never says unknown while the catalog is being read, then answers", async () => {
    const served = fetch;
    let serve: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      serve = resolve;
    });
    vi.stubGlobal("fetch", (url: string) => gate.then(() => served(url)));
    const { container } = open("/images/");
    type(KNOWN);
    expect(region(container).textContent).toBe(en.reading);
    await act(async () => serve());
    await ready();
    expect(region(container).textContent).toContain(en.known);
  });

  it("never says unknown when the catalog cannot be read", async () => {
    vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
    const { container } = open("/images/");
    type(KNOWN);
    await screen.findByRole("alert");
    expect(region(container).textContent).toBe(en.failed);
  });

  it("empties with Escape, and leaves the field with Enter without a line break", async () => {
    const { answer } = await opened("/images/?category=office");
    type(UNKNOWN);
    field().focus();
    const composed = createEvent.keyDown(field(), { key: "Enter", isComposing: true });
    fireEvent(field(), composed);
    expect(composed.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(field());
    const enter = createEvent.keyDown(field(), { key: "Enter" });
    fireEvent(field(), enter);
    expect(enter.defaultPrevented).toBe(true);
    expect(document.activeElement).not.toBe(field());
    expect(field().value).toBe(UNKNOWN);
    fireEvent.keyDown(field(), { key: "Escape" });
    expect(field().value).toBe("");
    expect(answer().textContent).toBe("");
    expect(address()).toBe("/images/?category=office");
  });

  it("asks nothing of the network and keeps nothing", async () => {
    await opened("/images/");
    const request = vi.fn();
    vi.stubGlobal("fetch", request);
    type(KNOWN);
    type(UNKNOWN);
    expect(request).not.toHaveBeenCalled();
    expect(localStorage.length).toBe(0);
  });
});

describe("a hash in the address", () => {
  it("fills the field and answers when the page opens", async () => {
    const { answer } = await opened(`/images/#${KNOWN}`);
    expect(field().value).toBe(KNOWN);
    expect(answer().textContent).toContain("Ubuntu 26.04.1");
  });

  it("is written by replacement, without scrolling, search kept, then taken away", async () => {
    await opened("/images/?category=office");
    const scroll = vi.fn();
    vi.stubGlobal("scrollTo", scroll);
    const pages = history.length;
    const line = `${KNOWN}  ubuntu.iso`;
    type(line);
    expect(address()).toBe(`/images/?category=office#${KNOWN}`);
    expect(field().value).toBe(line);
    expect(header().getByRole("group").querySelector("a")?.getAttribute("href")).toContain(
      `#${KNOWN}`,
    );
    type(KNOWN.slice(1));
    expect(address()).toBe("/images/?category=office");
    expect(field().value).toBe(KNOWN.slice(1));
    type(UNKNOWN);
    expect(address()).toBe(`/images/?category=office#${UNKNOWN}`);
    type("");
    expect(address()).toBe("/images/?category=office");
    expect(history.length).toBe(pages);
    expect(scroll).not.toHaveBeenCalled();
  });

  it("keeps the language of the page", async () => {
    open("/fr/images/?category=office");
    await ready();
    fireEvent.change(field("fr"), { target: { value: KNOWN } });
    expect(address()).toBe(`/fr/images/?category=office#${KNOWN}`);
  });

  it("stays in the field when the visitor skips to the content", async () => {
    const { answer } = await opened(`/images/#${KNOWN}`);
    act(() => history.pushState(null, "", "/images/#main"));
    act(() => void dispatchEvent(new PopStateEvent("popstate")));
    expect(field().value).toBe(KNOWN);
    expect(answer().textContent).toContain(en.known);
    type(KNOWN.slice(1));
    expect(address()).toBe("/images/#main");
    type(KNOWN);
    expect(address()).toBe(`/images/#${KNOWN}`);
  });

  it("leaves another fragment alone", async () => {
    open("/images/ubuntu/#main");
    await screen.findByRole("button", { name: /^Kubuntu/ });
    expect(pageField().value).toBe("");
    fireEvent.change(pageField(), { target: { value: "not a hash" } });
    fireEvent.change(pageField(), { target: { value: "" } });
    expect(address()).toBe("/images/ubuntu/#main");
  });

  it("leads the field when the visitor goes back and forward", async () => {
    await opened(`/images/#${KNOWN}`);
    act(() => history.pushState(null, "", `/images/#${UNKNOWN}`));
    act(() => void dispatchEvent(new PopStateEvent("popstate")));
    expect(field().value).toBe(UNKNOWN);
    act(() => history.back());
    await waitFor(() => expect(field().value).toBe(KNOWN));
    act(() => history.forward());
    await waitFor(() => expect(field().value).toBe(UNKNOWN));
  });

  it("goes away with its field when a filter rewrites the address", async () => {
    const { answer } = await opened(`/images/#${KNOWN}`);
    fireEvent.click(screen.getByRole("link", { name: /^Office/ }));
    expect(address()).toBe("/images/?category=office");
    expect(field().value).toBe("");
    expect(answer().textContent).toBe("");
  });

  it("takes the place of a name, and gives it back, one field for both", async () => {
    const { answer } = await opened("/images/?q=ubuntu&category=office");
    expect(field().value).toBe("ubuntu");
    expect(field().dir).toBe("auto");
    type(`${KNOWN}  ubuntu.iso`);
    expect(address()).toBe(`/images/?category=office#${KNOWN}`);
    expect(answer().textContent).toContain(en.known);
    type("fedora");
    expect(address()).toBe("/images/?category=office&q=fedora");
    expect(field().value).toBe("fedora");
    expect(answer().textContent).toBe("");
  });

  it("is never written there when the field refuses it", async () => {
    const { answer } = await opened("/images/?q=ubuntu");
    for (const refused of [KNOWN.slice(0, 20), `${KNOWN}a`, `${KNOWN} ${UNKNOWN}`]) {
      type(refused);
      expect(address(), refused).toBe("/images/");
      expect(field().value).toBe(refused);
      expect(answer().textContent).toBe(en.invalid);
    }
  });

  it("wins over a name in the same address", async () => {
    const { answer } = await opened(`/images/?q=ubuntu#${KNOWN}`);
    expect(field().value).toBe(KNOWN);
    expect(answer().textContent).toContain(en.known);
  });
});

describe("on a system page", () => {
  it("looks in the whole catalog and keeps the system in the address", async () => {
    const { container } = open("/images/?system=haiku");
    const page = await screen.findByRole("article");
    fireEvent.change(pageField(), { target: { value: hashOf("tails") } });
    expect(address()).toBe(`/images/?system=haiku#${hashOf("tails")}`);
    expect(region(container).textContent).toContain("Tails 7.16");
    expect(await violations(container)).toEqual([]);
    fireEvent.click(within(page).getByRole("link", { name: en.view }));
    expect(address()).toBe("/images/tails/?image=tails");
    expect(await screen.findByRole("heading", { level: 1, name: "Tails" })).toBeTruthy();
  });

  it("comes with the catalog, so that nothing typed is lost", async () => {
    const { container } = open(`/images/?system=haiku#${KNOWN}`);
    expect(screen.queryByRole("textbox", { name: en.label })).toBeNull();
    await screen.findByRole("article");
    expect(region(container).textContent).toContain(en.known);
  });

  it("is there when the catalog cannot be read", async () => {
    vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
    const { container } = open(`/images/?system=haiku#${KNOWN}`);
    await screen.findByRole("alert");
    expect(region(container).textContent).toBe(en.failed);
  });

  it("empties the field when another image of the system is chosen", async () => {
    open(`/images/ubuntu/#${KNOWN}`);
    await screen.findByRole("button", { name: /^Kubuntu/ });
    const page = screen.getByRole("article");
    expect(pageField().value).toBe(KNOWN);
    fireEvent.click(within(page).getByRole("button", { name: /^Kubuntu/ }));
    expect(address()).toBe("/images/ubuntu/?image=k26");
    expect(pageField().value).toBe("");
  });
});

const GUARANTEES: Record<Language, RegExp> = {
  en: /\b(safe|secure|authentic|genuine|trust\w*|legitimate|clean|verified|intact|valid|guarantee\w*)\b/i,
  fr: /sûre?\b|\bsaine?\b|authenti|fiable|sécuris|garanti|vérifiée?\b|légitime|intacte?\b|valide/i,
  es: /segur|auténtic|fiable|genuin|garanti|verificad|legítim|intact|válid/i,
  zh: /安全|可信|可靠|正版|保证|真实|无毒|放心|验证|完好|有效/,
  hi: /सुरक्षित|प्रामाणिक|विश्वसनीय|असली|भरोसे|गारंटी|सत्यापित|सही|वैध/,
  ar: /آمن|أمان|سليم|أصلي|موثوق|موثق|مضمون|ضمان|صالح|صحيح/,
};

const ABSENCE: Record<Language, RegExp> = {
  en: /unknown|not in/i,
  fr: /inconnue?\b|n'est pas dans/i,
  es: /desconocid|no está/i,
  zh: /未知|不在/,
  hi: /अज्ञात|में नहीं है/,
  ar: /غير موجود|غير معروف/,
};

describe("texts of the lookup", () => {
  it.each(LANGUAGES)("call a hash absent only when it is looked up ($code)", ({ code }) => {
    const { unknown, reading, failed, invalid } = texts(code);
    expect(unknown).toMatch(ABSENCE[code]);
    for (const said of [reading, failed, invalid]) {
      expect(said).not.toMatch(ABSENCE[code]);
    }
  });

  it.each(LANGUAGES)("answer in the language of the page ($code)", async ({ code }) => {
    const text = texts(code);
    const { container } = open(`${localized("/images/", code)}#${KNOWN}`);
    await waitFor(() => expect(region(container).textContent).toContain(text.known));
    expect(region(container).querySelector("bdi")?.dir).toBe("ltr");
    expect(field(code).dir).toBe("auto");
    expect(screen.getByRole("link", { name: text.view }).getAttribute("href")).toBe(
      `${localized("/images/ubuntu/", code)}?image=u26arm`,
    );
    expect(await violations(container)).toEqual([]);
  });

  it.each(LANGUAGES)("promise nothing about the file ($code)", ({ code }) => {
    for (const [name, said] of Object.entries(texts(code))) {
      expect(said.trim(), name).not.toBe("");
      expect(said, name).not.toMatch(GUARANTEES[code]);
    }
  });

  it("covers every image of the test catalog that has a hash", async () => {
    const { answer } = await opened("/images/");
    for (const image of CATALOG.images.filter(({ sha256 }) => sha256)) {
      type(image.sha256 ?? "");
      expect(answer().textContent, image.id).toContain(`${image.name} ${image.version}`);
    }
  });
});
