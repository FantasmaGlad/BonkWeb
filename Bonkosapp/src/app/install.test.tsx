import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PACKAGE_MANAGERS } from "../data/packageManagers";
import { APPS, CLIS, RELEASE } from "../data/releases";
import { open, prepareAppTests, violations } from "../test/app";
import { browseAs, UBUNTU_FIREFOX } from "../test/fixtures";

prepareAppTests();

describe("download and commands", () => {
  it("lists the files of the latest release and marks the machine's processor", async () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    const { container } = open("/install/");
    expect(screen.getByText(new RegExp(`Bonk ${RELEASE.version},`))).toBeTruthy();
    for (const build of APPS.flatMap((platform) => platform.builds)) {
      expect(container.querySelector(`a[href="${build.url}"]`), build.name).toBeTruthy();
    }
    const deb = APPS[0]?.builds[0];
    expect(container.querySelector(`a[href="${deb?.url}"]`)?.getAttribute("aria-current")).toBe(
      "true",
    );
    expect(await violations(container)).toEqual([]);
  });

  it("says what was not tried on a real drive", () => {
    open("/install/");
    const heading = (name: string) =>
      screen.getByRole("heading", { level: 3, name }).parentElement?.textContent ?? "";
    expect(heading("Linux")).toContain("Tried on real drives.");
    expect(heading("Windows 10+")).toContain("Tried on real drives.");
    expect(heading("macOS 12+")).toContain("not yet on a real drive");
    expect(heading("macOS 12+")).toContain("the command line comes from Homebrew or the script");
    expect(heading("Android 8+")).toContain("Tried on real drives.");
    expect(heading("Android 8+")).toContain("Tried on five phones.");
    fireEvent.click(screen.getByRole("tab", { name: "Chromebook" }));
    expect(document.body.textContent).toContain(
      "once it is enabled for Linux in the ChromeOS settings",
    );
  });

  it("opens on the machine's manager and moves through the tabs with the keyboard", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/install/");
    expect(screen.getAllByRole("tab").length).toBe(PACKAGE_MANAGERS.length);
    expect(screen.getByRole("tab", { selected: true }).textContent).toBe("APT");
    fireEvent.click(screen.getByRole("tab", { name: "pacman" }));
    expect(screen.getByRole("tabpanel").textContent).toContain("sudo pacman -R bonk");
    fireEvent.keyDown(screen.getByRole("tab", { name: "pacman" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { selected: true }).textContent).toBe("Homebrew");
    expect(screen.getByRole("tabpanel").textContent).not.toContain("bonk-cli");
  });

  it("gathers the windowless version: script, bonk-cli package and archives with their size", () => {
    const { container } = open("/install/");
    const section = container.querySelector("#cli") as HTMLElement;
    expect(section.textContent).toContain("install.sh | sh");
    expect(section.textContent).toContain("install.ps1 | iex");
    for (const manager of PACKAGE_MANAGERS) {
      expect(section.textContent, manager.id).toContain(manager.cli);
    }
    for (const build of CLIS.flatMap((platform) => platform.builds)) {
      expect(section.querySelector(`a[href="${build.url}"]`), build.name).toBeTruthy();
    }
    expect(section.textContent).toMatch(/\d MB/);
  });

  it("opens on a first screen that leads to the four sections", () => {
    const { container } = open("/install/");
    const first = screen.getByRole("heading", { level: 1 }).closest("section") as HTMLElement;
    const targets = within(first)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href?.startsWith("#"));
    expect(targets).toEqual(["#apps", "#terminal", "#cli", "#commands", "#apps"]);
    for (const target of targets) {
      expect(container.querySelector(target ?? ""), target ?? "").toBeTruthy();
    }
  });

  it("gives the essential flow then every command, advanced options apart", () => {
    const { container } = open("/install/?lang=fr");
    const section = container.querySelector("#commands") as HTMLElement;
    const flow = [...section.querySelectorAll("ol pre")].map((pre) => pre.textContent);
    expect(flow).toEqual([
      "bonk disk list",
      "bonk catalog list",
      "bonk disk write <DISK> --image <ID> --yes",
    ]);
    const write = within(section).getByText("bonk disk write <TARGET> [SOURCE]").closest("details");
    const advanced = write?.querySelector("details");
    expect(advanced?.querySelector("summary")?.textContent).toBe("Options avancées");
    expect(advanced?.textContent).toContain("--trace-io");
    expect(advanced?.textContent).not.toContain("--image <ID>");
    expect(within(section).getByText("bonk cache clean")).toBeTruthy();
  });
});
