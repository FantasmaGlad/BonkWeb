import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ARCH_LABELS } from "../data/platforms";
import { PROCESSORS } from "../data/processors";
import { APPS, CLIS, forProcessor } from "../data/releases";
import { en } from "../i18n/en";
import { open, prepareAppTests, violations } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";
import { processorPath } from "./routes";

prepareAppTests();

const urls = (container: HTMLElement) =>
  [...container.querySelectorAll("main a")].map((link) => link.getAttribute("href"));

describe("processor pages", () => {
  it.each(PROCESSORS)("$slug lists the files of its processor and no other", async (processor) => {
    const { container } = open(processorPath(processor));
    const name = en.processors.names[processor.arch];
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      `Bonk for ${name} processors`,
    );
    expect(document.title).toBe(`Download for ${name} processors | Bonk`);
    const own = [...forProcessor(APPS, processor.arch), ...forProcessor(CLIS, processor.arch)]
      .flatMap((platform) => platform.builds)
      .map((build) => build.url);
    const every = [...APPS, ...CLIS]
      .flatMap((platform) => platform.builds)
      .map((build) => build.url);
    const shown = urls(container).filter((url) => url && every.includes(url));
    expect(shown.sort()).toEqual([...own].sort());
    expect(await violations(container)).toEqual([]);
  });

  it("links every processor and names the one the page is about", () => {
    open("/install/arm64/");
    const nav = within(screen.getByRole("navigation", { name: "Processors" }));
    expect(nav.getAllByRole("link").map((link) => link.textContent)).toEqual(
      PROCESSORS.map((processor) => ARCH_LABELS[processor.arch]),
    );
    expect(nav.getByRole("link", { name: "ARM64" }).getAttribute("aria-current")).toBe("page");
    expect(nav.getByRole("link", { name: "x86" }).getAttribute("href")).toBe("/install/x86/");
  });

  it("names the visitor's processor on the download page", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/install/");
    const nav = screen.getByRole("navigation", { name: "Processors" });
    expect(nav.textContent).toContain("x86_64 (yours)");
    expect(nav.textContent).not.toContain("ARM64 (yours)");
  });
});
