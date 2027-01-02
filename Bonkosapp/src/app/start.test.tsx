import { act, screen } from "@testing-library/react";
import type { Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DICTIONARIES, prepareAppTests } from "../test/app";
import { hashOf } from "../test/fixtures";
import { start } from "./start";

prepareAppTests();

const SECOND = 1000;
const { market, common } = DICTIONARIES.en;
const LIST = `<main><p id="written">Written beforehand</p><textarea id="catalog-search"></textarea></main>`;
const PAGE = `<main><p id="written">Written beforehand</p><textarea id="hash-lookup"></textarea></main>`;

let root: Root | undefined;
let asked: string[] = [];

const written = () => document.getElementById("written");
const field = () => screen.getByRole<HTMLTextAreaElement>("textbox");
const address = () => `${location.pathname}${location.search}${location.hash}`;

const answerAfter = (seconds: number, answer: (url: string) => Promise<Response> = fetch) => {
  asked = [];
  vi.stubGlobal("fetch", async (url: string) => {
    asked.push(url);
    await new Promise((resolve) => setTimeout(resolve, seconds * SECOND));
    return answer(url);
  });
};

const visit = (at: string, html: string) => {
  history.replaceState(null, "", at);
  document.body.innerHTML = `<div id="root">${html}</div>`;
  const container = document.getElementById("root") as HTMLElement;
  return start(container).then((started) => {
    root = started;
  });
};

const pass = (seconds: number) =>
  act(async () => void (await vi.advanceTimersByTimeAsync(seconds * SECOND)));

const typeEarly = (value: string) => {
  field().focus();
  field().value = value;
  field().setSelectionRange(1, 2);
};

beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));
afterEach(() => {
  act(() => root?.unmount());
  root = undefined;
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("a catalog slow to come", () => {
  it.each([
    ["the list", "/images/", LIST],
    ["the page of a system", "/images/ubuntu/", PAGE],
  ])("leaves %s as written until it is there, asked once", async (_, at, html) => {
    answerAfter(20);
    const started = visit(at, html);
    for (const seconds of [2, 2, 15]) {
      await pass(seconds);
      expect(written()).toBeTruthy();
      expect(asked).toHaveLength(2);
    }
    await pass(1);
    await act(() => started);
    expect(written()).toBeNull();
    expect(screen.getByRole("main").textContent).toContain("Ubuntu");
    await pass(60);
    expect(new Set(asked).size).toBe(2);
    expect(asked).toHaveLength(2);
  });

  it("leaves the list as written until it fails, then says so, asked once", async () => {
    answerAfter(20, () => Promise.reject(new Error("offline")));
    const started = visit("/images/", LIST);
    await pass(19);
    expect(written()).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    await pass(1);
    await act(() => started);
    expect(screen.getByRole("alert").textContent).toBe(common.catalogFailed);
    await pass(60);
    expect(asked).toHaveLength(2);
  });
});

describe("what is typed before the page runs", () => {
  it("is searched once it does, the cursor where it was", async () => {
    answerAfter(5);
    const started = visit("/images/", LIST);
    await pass(4);
    typeEarly("fedora");
    await pass(1);
    await act(() => started);
    expect(field().value).toBe("fedora");
    expect(address()).toBe("/images/?q=fedora");
    expect(document.getElementById("results")?.textContent).toBe(market.results(1));
    expect(document.activeElement).toBe(field());
    expect([field().selectionStart, field().selectionEnd]).toEqual([1, 2]);
  });

  it("is looked up on the page of a system, and refused by the same rule", async () => {
    answerAfter(5);
    const known = visit("/images/ubuntu/", PAGE);
    typeEarly(hashOf("tails"));
    await pass(5);
    await act(() => known);
    expect(address()).toBe(`/images/ubuntu/#${hashOf("tails")}`);
    expect(screen.getByRole("main").textContent).toContain(market.hash.known);
    act(() => root?.unmount());
    const refused = visit("/images/", LIST);
    typeEarly("1f2e3d4c5b6a79880123...");
    await pass(5);
    await act(() => refused);
    expect(field().value).toBe("1f2e3d4c5b6a79880123...");
    expect(address()).toBe("/images/");
    expect(screen.getByText(market.hash.invalid)).toBeTruthy();
  });

  it("leaves the search of the address alone when nothing was typed", async () => {
    answerAfter(0);
    const started = visit("/images/?q=ubuntu", LIST);
    await pass(1);
    await act(() => started);
    expect(field().value).toBe("ubuntu");
    expect(address()).toBe("/images/?q=ubuntu");
  });
});
