import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PACKAGE_MANAGERS } from "../data/packageManagers";
import { APPS, RELEASE } from "../data/releases";
import { open, prepareAppTests, violations } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";

prepareAppTests();

describe("home", () => {
  it("offers this machine's installer then the systems, without a command", async () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    const { container } = open("/");
    const hero = screen.getByRole("heading", { level: 1 }).closest("section") as HTMLElement;
    const [download, explore] = within(hero).getAllByRole("link");
    const deb = APPS.find((platform) => platform.id === "linux-deb")?.builds[0];
    expect(download?.textContent).toBe("Download for Linux.deb");
    expect(download?.getAttribute("href")).toBe(deb?.url);
    expect(explore?.textContent).toBe("Explore systems");
    expect(download?.querySelector("img")?.getAttribute("src")).toBe("/logos/linux.png");
    await screen.findByRole("link", { name: "See all 4 systems" });
    const recent = screen.getByRole("heading", { level: 3, name: "Latest releases" }).parentElement;
    expect(recent?.querySelectorAll("li").length).toBe(4);
    expect(
      within(recent as HTMLElement)
        .getByRole("link", { name: /^Ubuntu/ })
        .getAttribute("href"),
    ).toBe("/images/?system=ubuntu");
    expect(container.querySelector("pre")).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("shows the release download count read at build time, in the language of the page", () => {
    for (const [address, label, language] of [
      ["/", "Downloads", "en"],
      ["/fr/", "Téléchargements", "fr"],
    ] as const) {
      open(address);
      const count = new Intl.NumberFormat(language).format(Number(RELEASE.downloads));
      const badge = screen.getByRole("link", { name: `${label} ${count}` });
      expect(badge.getAttribute("href")).toBe(
        "https://github.com/FantasmaGlad/Bonk/releases/latest",
      );
      cleanup();
    }
  });

  it("shows the latest release with its day, linked to it", () => {
    open("/");
    const badge = screen.getByRole("link", {
      name: `Version ${RELEASE.version} (${RELEASE.published})`,
    });
    expect(badge.getAttribute("href")).toBe("https://github.com/FantasmaGlad/Bonk/releases/latest");
  });

  it("lets the user pick another system and remembers it", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    const { unmount } = open("/");
    fireEvent.click(screen.getByRole("button", { name: "Another system" }));
    expect(screen.getByRole("tab", { selected: true }).textContent).toBe("Linux");
    expect(screen.getAllByRole("button", { pressed: true }).length).toBe(1);
    const mac = screen.getByRole("tab", { name: "macOS 12+" });
    expect(mac.querySelector("bdi")?.textContent).toBe("macOS 12+");
    fireEvent.click(mac);
    const [image] = screen.getAllByRole("button", { name: /\.dmg/ });
    if (!image) throw new Error("no macOS disk image offered");
    fireEvent.click(image);
    expect(screen.queryByRole("tab")).toBeNull();
    const dmg = APPS.find((platform) => platform.id === "macos")?.builds[0];
    expect(screen.getByRole("link", { name: /Download for macOS/ }).getAttribute("href")).toBe(
      dmg?.url,
    );
    unmount();
    open("/");
    expect(screen.getByRole("link", { name: /Download for macOS/ })).toBeTruthy();
  });

  it("closes the list of systems on a press outside, not on a press inside", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    const { container } = open("/");
    fireEvent.click(screen.getByRole("button", { name: "Another system" }));
    fireEvent.pointerDown(screen.getByRole("tab", { name: "Linux" }));
    expect(screen.getByRole("tab", { name: "Linux" })).toBeTruthy();
    fireEvent.pointerDown(container.querySelector("footer") as HTMLElement);
    expect(screen.queryByRole("tab")).toBeNull();
  });

  it("gives the focus back to its button when Escape closes the list of systems", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/");
    const button = screen.getByRole("button", { name: "Another system" });
    fireEvent.click(button);
    screen.getByRole("tab", { name: "Linux" }).focus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("tab")).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it("gives a distribution without a package file the command of its manager", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    const { container, unmount } = open("/");
    fireEvent.click(screen.getByRole("button", { name: "Another system" }));
    const rows = screen.getAllByRole("listitem").map((row) => row.textContent ?? "");
    expect(rows.findIndex((row) => row.startsWith("Gentoo"))).toBe(
      rows.findIndex((row) => row.startsWith("Any distribution")) - 1,
    );
    fireEvent.click(screen.getByRole("button", { name: /Gentoo/ }));
    const portage = PACKAGE_MANAGERS.find((manager) => manager.id === "portage");
    expect(container.querySelector("pre")?.textContent).toBe(portage?.install.replaceAll("\n", ""));
    expect(screen.queryByRole("link", { name: /Download for/ })).toBeNull();
    unmount();
    open("/");
    fireEvent.click(screen.getByRole("button", { name: "Another system" }));
    expect(screen.getByRole("button", { pressed: true }).textContent).toBe("GentooPortage");
  });

  it("points to the downloads when the processor is unknown", () => {
    browseAs("Mozilla/5.0 (Windows NT 10.0)", "Win32");
    open("/");
    expect(screen.getByRole("link", { name: "Download Bonk" }).getAttribute("href")).toBe(
      "/install/#apps",
    );
  });

  it("says when the catalog does not answer, and keeps the Bonk download", async () => {
    vi.stubGlobal("fetch", async () => new Response("", { status: 503 }));
    open("/");
    expect((await screen.findByRole("alert")).textContent).toContain("cannot be read");
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
  });
});
