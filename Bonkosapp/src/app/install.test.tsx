import { act, cleanup, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CHANNELS, PACKAGE_MANAGERS, REPOSITORIES } from "../data/packageManagers";
import { APPS, CLIS, RELEASE } from "../data/releases";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { localized } from "../i18n/language";
import { listLabel } from "../shared/catalog/format";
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

  it("states the requirements of each system and of each manager", () => {
    open("/install/");
    const heading = (name: string) =>
      screen.getByRole("heading", { level: 3, name }).parentElement?.textContent ?? "";
    expect(heading("macOS 12+")).toContain(
      "the command line comes from Homebrew or the install script",
    );
    fireEvent.click(screen.getByRole("tab", { name: "pkg" }));
    expect(screen.getByRole("tabpanel").textContent).toContain("FreeBSD 14+ (x86: FreeBSD 14)");
    fireEvent.click(screen.getByRole("tab", { name: "Chromebook" }));
    expect(document.body.textContent).toContain(
      "once it is enabled for Linux in the ChromeOS settings",
    );
  });

  it("gives each channel tab the anchor of the package site and opens the one the address names", () => {
    open("/install/");
    expect(screen.getAllByRole("tab").map((tab) => tab.id)).toEqual([
      "apt",
      "dnf",
      "zypper",
      "pacman",
      "freebsd",
      "portage",
      "homebrew",
      "scoop",
      "winget",
      "chromebook",
    ]);
    expect(CHANNELS.map(({ anchor }) => anchor)).toEqual(
      screen.getAllByRole("tab").map((tab) => tab.id),
    );
    for (const channel of CHANNELS) {
      cleanup();
      open(`/fr/install/#${channel.anchor}`);
      expect(screen.getByRole("tab", { selected: true }).id).toBe(channel.anchor);
      expect(document.querySelectorAll(`[id="${channel.anchor}"]`).length).toBe(1);
    }
  });

  it("shows winget as coming, with its review and its logo, and no command", () => {
    const { container } = open("/fr/install/#winget");
    const tab = screen.getByRole("tab", { selected: true });
    expect(tab.textContent).toBe("winget");
    expect(tab.querySelector("img")?.getAttribute("src")).toBe("/logos/winget.png");
    const panel = screen.getByRole("tabpanel");
    expect(panel.textContent).toBe("Windows 10+ · à venir");
    expect(within(panel).getByRole("link", { name: "winget: à venir" }).getAttribute("href")).toBe(
      "https://github.com/microsoft/winget-pkgs/pull/483307",
    );
    expect(panel.querySelector("pre")).toBeNull();
    expect(container.textContent).not.toMatch(/winget (install|upgrade|uninstall)/);
    expect(PACKAGE_MANAGERS.some(({ name }) => name === "winget")).toBe(false);
  });

  it("ignores an anchor that names no manager", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/install/#terminal");
    expect(screen.getByRole("tab", { selected: true }).id).toBe("apt");
    cleanup();
    open("/install/#constructor");
    expect(screen.getByRole("tab", { selected: true }).id).toBe("apt");
  });

  it("writes the chosen channel in the address and keeps it across links within the page", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/install/#pacman");
    fireEvent.click(screen.getByRole("tab", { name: "DNF" }));
    expect(location.hash).toBe("#dnf");
    const follow = (hash: string) =>
      act(() => {
        history.pushState(null, "", `/install/${hash}`);
        dispatchEvent(new PopStateEvent("popstate"));
      });
    follow("#cli");
    expect(screen.getByRole("tab", { selected: true }).id).toBe("dnf");
    follow("#portage");
    expect(screen.getByRole("tab", { selected: true }).id).toBe("portage");
  });

  it("offers the FreeBSD script beside pkg, which installs the window", () => {
    const { container } = open("/install/#freebsd");
    const script = PACKAGE_MANAGERS.find(({ id }) => id === "pkg")?.script ?? "";
    expect(script).toBe("fetch -o - https://packages.bonk-os.app/install.sh | sh");
    expect(screen.getByRole("tabpanel").textContent).toContain(script);
    expect(container.querySelector("#cli")?.textContent).not.toContain(script);
  });

  it.each([
    ["en", en],
    ["fr", fr],
  ] as const)("names the package managers from the data (%s)", (language, text) => {
    const { container } = open(localized("/install/", language));
    const terminal = container.querySelector('a[href="#terminal"]')?.textContent ?? "";
    const names = REPOSITORIES.map(({ name }) => name);
    expect(names).toEqual([
      "APT",
      "DNF",
      "Zypper",
      "pacman",
      "pkg",
      "Portage",
      "Homebrew",
      "Scoop",
    ]);
    expect(terminal).toBe(
      `${text.install.sections.terminal}${text.install.sectionTexts.terminal(listLabel(names, language))}`,
    );
    for (const name of names) expect(terminal).toContain(name);
    expect(terminal).not.toContain("Chromebook");
  });

  it("opens on the machine's manager and moves through the tabs with the keyboard", () => {
    browseAs(UBUNTU_FIREFOX, "Linux x86_64");
    open("/install/");
    expect(screen.getAllByRole("tab").length).toBe(CHANNELS.length);
    expect(screen.getByRole("tab", { selected: true }).textContent).toBe("APT");
    fireEvent.click(screen.getByRole("tab", { name: "pkg" }));
    expect(screen.getByRole("tabpanel").textContent).toContain("pkg delete bonk");
    fireEvent.keyDown(screen.getByRole("tab", { name: "pkg" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { selected: true }).textContent).toBe("Portage");
    expect(screen.getByRole("tabpanel").textContent).toContain(
      "sudo emerge --unmerge sys-apps/bonk-bin",
    );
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

  it("says how to uninstall what each script installs, and the bonk-cli package", () => {
    const { container } = open("/install/");
    const section = container.querySelector("#cli")?.textContent ?? "";
    expect(section).toContain("rm ~/.local/bin/bonk");
    expect(section).toContain("~/.zshrc, ~/.bashrc, ~/.bash_profile or ~/.profile");
    expect(section).toContain('Remove-Item -Recurse "$env:LOCALAPPDATA\\Programs\\Bonk"');
    expect(section).toContain("pkg uninstall bonk");
    expect(section).toContain("$PREFIX/etc/apt/sources.list.d/bonk.list");
    expect(section).toContain("name bonk-cli in the removal commands");
  });

  it("marks the x86 files made for one distribution", () => {
    const { container } = open("/install/x86/");
    const small = (id: string) => {
      const url = APPS.find((platform) => platform.id === id)?.builds.find(
        ({ arch }) => arch === "i686",
      )?.url;
      return container.querySelector(`a[href="${url}"]`)?.parentElement?.textContent;
    };
    expect(small("linux-rpm")).toMatch(/^x86 .*, openSUSE$/);
    expect(small("linux-pacman")).toMatch(/^x86 .*, Arch Linux 32$/);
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

  it("gives the essential flow then the main commands, advanced options apart", () => {
    const { container } = open("/fr/install/");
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
    expect(within(section).getByText("bonk cache clean [SHA256]")).toBeTruthy();
    expect(section.textContent).not.toContain("`");
    expect(
      within(section).getByRole("link", { name: "référence des commandes" }).getAttribute("href"),
    ).toBe("/commands/");
  });

  it("names in the visitor's language the file made for every Mac", () => {
    const universal = (address: string) => {
      const { container } = open(address);
      const url = APPS.find(({ id }) => id === "macos")?.builds[0]?.url;
      const label = container.querySelector(`a[href="${url}"]`)?.textContent;
      cleanup();
      return label;
    };
    expect(universal("/install/")).toBe("Universal");
    expect(universal("/fr/install/")).toBe("Universel");
  });

  it.each([
    [
      "en",
      "APT, DNF, Zypper, pacman, and pkg replace",
      "with Portage, Homebrew, and Scoop, remove",
    ],
    [
      "fr",
      "APT, DNF, Zypper, pacman et pkg remplacent",
      "avec Portage, Homebrew et Scoop, retirez",
    ],
  ] as const)(
    "says from the data which managers swap bonk and bonk-cli (%s)",
    (language, swap, remove) => {
      const { container } = open(localized("/install/", language));
      const section = container.querySelector("#cli")?.textContent ?? "";
      expect(section).toContain(swap);
      expect(section).toContain(remove);
    },
  );

  it("gives Termux its own logo and keeps the Android logo for Android", () => {
    const { container } = open("/install/");
    const logos = (section: string) =>
      [...container.querySelectorAll(`#${section} img`)].map((img) => img.getAttribute("src"));
    expect(logos("cli")).toContain("/logos/termux.png");
    expect(logos("cli")).not.toContain("/logos/android.png");
    expect(logos("apps")).toContain("/logos/android.png");
    expect(logos("apps")).not.toContain("/logos/termux.png");
  });

  it("gives every channel tab its logo from the data", () => {
    open("/install/");
    expect(
      screen
        .getAllByRole("tab")
        .map((tab) => [tab.id, tab.querySelector("img")?.getAttribute("src")]),
    ).toEqual([
      ["apt", "/logos/debian.png"],
      ["dnf", "/logos/fedora.png"],
      ["zypper", "/logos/opensuse.png"],
      ["pacman", "/logos/arch.png"],
      ["freebsd", "/logos/freebsd.png"],
      ["portage", "/logos/gentoo.png"],
      ["homebrew", "/logos/homebrew.png"],
      ["scoop", "/logos/windows.png"],
      ["winget", "/logos/winget.png"],
      ["chromebook", "/logos/linux.png"],
    ]);
  });
});
