import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bonkLink } from "../features/marketplace/hooks/useBonkLink";
import { imageCommand, targetPlaceholder } from "../features/marketplace/lib/command";
import { compareVersions } from "../shared/catalog/images";
import { image } from "../test/fixtures";
import type { Arch } from "../types/machine";
import type { PlatformDefinition } from "../types/release";
import { FALLBACK_TAXONOMY, taxonomyOf, termLabel } from "./categories";
import {
  BURN_COMMAND,
  COMMON_FLAGS,
  commandNamed,
  ESSENTIAL_FLOW,
  isCommonFlag,
  REFERENCE_COMMANDS,
  VAULT_ADD_COMMAND,
  WRITE_COMMAND,
} from "./commands";
import { LOCAL_LOGOS } from "./logos";
import { CLI_MANAGERS, PACKAGE_MANAGERS } from "./packageManagers";
import {
  APP_PLATFORMS,
  CLI_PLATFORMS,
  DEEP_LINK,
  FREEBSD,
  OS_GROUPS,
  osName,
  osRange,
} from "./platforms";
import { APPS, CLIS, RELEASE, resolvePlatforms } from "./releases";
import { PUBLISHER_DRIVES } from "./systems";

const due = ({ from }: { from?: string }) => !from || compareVersions(RELEASE.version, from) <= 0;

describe("latest release", () => {
  it("every declared platform has at least one published file, under its published name", () => {
    expect(APPS.map((platform) => platform.id)).toEqual(
      APP_PLATFORMS.filter(due).map(({ id }) => id),
    );
    expect(CLIS.map((platform) => platform.id)).toEqual(
      CLI_PLATFORMS.filter(due).map(({ id }) => id),
    );
    for (const { builds } of [...APPS, ...CLIS]) {
      for (const build of builds) {
        expect(build.url).toBe(`${RELEASE.base}/${build.name}`);
        expect(build.name).toContain(RELEASE.version);
        expect(build.sha256).toMatch(/^[0-9a-f]{64}$/);
        expect(build.size).toBeGreaterThan(0);
      }
    }
  });

  it("a macOS file for one processor names the Macs it is for, the universal one does not", () => {
    const names = ["universal", "aarch64", "x86_64"].map((arch) => `bonk-1.0.0-macos-${arch}.dmg`);
    const release = {
      version: "1.0.0",
      tag: "v1.0.0",
      published: "2026-01-01",
      base: "https://example.org",
      assets: names.map((name) => ({ name, size: 1, sha256: "0".repeat(64) })),
    };
    const [macos] = resolvePlatforms(
      APP_PLATFORMS.filter(({ id }) => id === "macos"),
      release,
    );
    expect(macos?.builds.map(({ arch, host }) => [arch, host])).toEqual([
      ["universal", undefined],
      ["aarch64", "appleSilicon"],
      ["x86_64", "intel"],
    ]);
  });

  it("FreeBSD gets the window and the command line on every processor", () => {
    const names = ["x86_64", "aarch64", "i686", "riscv64"].flatMap((arch) => [
      `bonk-1.0.0-freebsd-${arch}.pkg`,
      `bonk-cli-1.0.0-freebsd-${arch}.tar.gz`,
    ]);
    const release = {
      version: "1.0.0",
      tag: "v1.0.0",
      published: "2026-01-01",
      base: "https://example.org",
      assets: names.map((name) => ({ name, size: 1, sha256: "0".repeat(64) })),
    };
    const builds = (platforms: readonly PlatformDefinition[]) =>
      resolvePlatforms(
        platforms.filter(({ os }) => os === "freebsd"),
        release,
      ).flatMap((platform) => platform.builds.map(({ arch }) => arch));
    const every = ["x86_64", "aarch64", "i686", "riscv64"];
    expect(builds(APP_PLATFORMS)).toEqual(every);
    expect(builds(CLI_PLATFORMS)).toEqual(every);
    expect(every.map((arch) => osName(FREEBSD, arch as Arch))).toEqual([
      "FreeBSD 14+",
      "FreeBSD 14+",
      "FreeBSD 14",
      "FreeBSD 14+",
    ]);
    expect(osRange(FREEBSD)).toBe("FreeBSD 14+ (x86: FreeBSD 14)");
  });

  it("every operating system has its files and every logo its image", () => {
    const published = OS_GROUPS.filter((group) =>
      APP_PLATFORMS.some((platform) => platform.os === group.os && due(platform)),
    );
    for (const group of published) {
      expect(
        APPS.some((platform) => platform.os === group.os),
        group.os,
      ).toBe(true);
    }
    const logos = [...APP_PLATFORMS, ...CLI_PLATFORMS].flatMap((platform) => platform.logos);
    for (const logo of [
      ...logos,
      ...PACKAGE_MANAGERS.map((channel) => channel.logo),
      ...OS_GROUPS.map((group) => group.logo),
      ...LOCAL_LOGOS,
    ]) {
      expect(existsSync(`public/logos/${logo}.png`), logo).toBe(true);
    }
  });
});

describe("package managers", () => {
  it("give install, update and remove, and bonk-cli everywhere but on winget", () => {
    for (const manager of PACKAGE_MANAGERS) {
      expect(manager.install && manager.update && manager.remove, manager.id).toBeTruthy();
    }
    for (const { id, cli } of CLI_MANAGERS) expect(cli, id).toContain("bonk-cli");
    expect(PACKAGE_MANAGERS.filter(({ cli }) => !cli).map(({ id }) => id)).toEqual(["winget"]);
  });

  it("removes the repository and the key with the package", () => {
    const removal = (id: string) => PACKAGE_MANAGERS.find((manager) => manager.id === id)?.remove;
    for (const { id, install, remove } of PACKAGE_MANAGERS) {
      const files = install.match(/\/(?:etc|usr)\/[\w./-]+\.(?:list|gpg|repo|pub|conf)/g) ?? [];
      for (const file of files) expect(remove, id).toContain(file);
    }
    expect(removal("dnf")).toContain("grep -i 4d67014b");
    expect(removal("zypper")).toContain("sudo zypper removerepo bonk\nsudo rpm -e ");
    expect(removal("pacman")).toMatch(/pacman-key --delete [0-9A-F]{40}$/);
    expect(removal("portage")).toContain("sudo eselect repository remove -f bonk");
    expect(removal("brew")).toContain("brew untap fantasmaglad/bonk");
  });

  it("names the only distribution of an x86 package made for one", () => {
    const x86 = (id: string) =>
      APPS.find((platform) => platform.id === id)?.builds.find(({ arch }) => arch === "i686");
    expect(x86("linux-rpm")?.system).toBe("openSUSE");
    expect(x86("linux-pacman")?.system).toBe("Arch Linux 32");
    expect(x86("linux-deb")?.system).toBeUndefined();
  });

  it("gives Zypper the repository of the machine's processor, never a hardcoded x86_64 one", () => {
    const zypper = PACKAGE_MANAGERS.find((manager) => manager.id === "zypper");
    expect(zypper?.install).toContain("/rpm/bonk.repo");
    expect(zypper?.install).not.toContain("/rpm/x86_64");
  });

  it("gives pkg the signed repository of the machine's processor", () => {
    const pkg = PACKAGE_MANAGERS.find((manager) => manager.id === "pkg");
    expect(pkg?.install).toContain('/freebsd/$(uname -p)"');
    expect(pkg?.install).toContain('signature_type: "pubkey"');
    expect(pkg?.install).toContain("/bonk-pkg.pub");
  });

  it("installs with pacman through a full upgrade, never a partial one", () => {
    const pacman = PACKAGE_MANAGERS.find((manager) => manager.id === "pacman");
    const installs = [pacman?.install, pacman?.cli]
      .join("\n")
      .split("\n")
      .filter((line) => line.includes("pacman -S"));
    expect(installs).toEqual(["sudo pacman -Syu bonk", "sudo pacman -Syu bonk-cli"]);
  });
});

describe("commands", () => {
  it("the flow and the reference name only commands and options that exist", () => {
    for (const name of [...REFERENCE_COMMANDS, ...ESSENTIAL_FLOW.map((step) => step.command)]) {
      const entry = commandNamed(name);
      expect(entry?.text.en && entry.text.fr, name).toBeTruthy();
    }
    const flags = REFERENCE_COMMANDS.flatMap((name) => commandNamed(name)?.options ?? []);
    for (const common of COMMON_FLAGS) {
      expect(
        flags.some((row) => row.flag.includes(common)),
        common,
      ).toBe(true);
    }
    expect(isCommonFlag("--image <ID>")).toBe(true);
    expect(isCommonFlag("--sha256-file <PATH_OR_URL>")).toBe(false);
  });

  it.each([
    ["write", WRITE_COMMAND, "<DISK>", {}],
    ["vault", VAULT_ADD_COMMAND, "<DISK>", { usb_boot: false, vault: true }],
    ["burn", BURN_COMMAND, "<DRIVE>", { usb_boot: false, media: "optical" }],
  ] as const)(
    "the %s command guesses no target and uses only bonk options",
    (_, name, target, fields) => {
      const chosen = image("ubuntu-26.04-x86_64", "ubuntu", "26.04", fields);
      expect(imageCommand(chosen)).toBe(`${name} ${target} --image ubuntu-26.04-x86_64 --yes`);
      expect(targetPlaceholder(chosen)).toBe(target);
      const options = commandNamed(name)?.options.map((row) => row.flag) ?? [];
      expect(options).toContain("--image <ID>");
      expect(options).toContain("--yes");
    },
  );

  it("gives no command for an image that only its publisher's page offers", () => {
    const { url, ...withdrawn } = image("a", "f", "1", { usb_boot: false, media: "optical" });
    expect(url).toBeTruthy();
    expect(imageCommand(withdrawn)).toBeUndefined();
  });
});

describe("bonk:// link", () => {
  it("appears with 0.0.6, the first release that handles the scheme", () => {
    expect(DEEP_LINK.since).toBe("0.0.6");
    expect(bonkLink("mint", "0.0.5", DEEP_LINK)).toBeUndefined();
    expect(bonkLink("mint", "0.0.6", DEEP_LINK)).toBe("bonk://install/mint");
  });

  it("appears from the release that declares it", () => {
    const config = { since: "0.1.0", template: "bonk://install/{image}" };
    expect(bonkLink("linuxmint-22.3", "0.0.9", config)).toBeUndefined();
    expect(bonkLink("linuxmint-22.3", "0.1.0", config)).toBe("bonk://install/linuxmint-22.3");
    expect(bonkLink("a b", "1.0.0", config)).toBe("bonk://install/a%20b");
  });
});

describe("system records", () => {
  it("every hardware value cites the publisher's page", () => {
    for (const [id, drive] of Object.entries(PUBLISHER_DRIVES)) {
      expect(drive.source, id).toMatch(/^https:\/\//);
    }
  });

  it("the catalog taxonomy replaces the built-in copy, missing term by missing term", () => {
    const own = taxonomyOf(null);
    expect(own.uses.map((term) => term.id)).toContain("security");
    const published = taxonomyOf({
      families: [],
      images: [],
      taxonomy: { uses: [{ id: "retro", en: "Retro", fr: "Rétro" }] },
    });
    expect(published.uses.map((term) => term.id)).toEqual(["retro"]);
    expect(published.bases).toBe(FALLBACK_TAXONOMY.bases);
    expect(termLabel(published.uses, "retro", "fr")).toBe("Rétro");
    expect(termLabel(published.uses, "inconnu", "en")).toBe("inconnu");
  });
});
