import type { CliManager, PackageManager } from "../types/release";
import { OVERLAY, PACKAGES as URL } from "./links";
import { FREEBSD, MACOS, osRange, WINDOWS } from "./platforms";

const KEY = "8DE680FFBE475B663E8B019A757866E34D67014B";

const REMOVE_RPM_KEY = `sudo rpm -e $(rpm -qa 'gpg-pubkey*' | grep -i ${KEY.slice(-8).toLowerCase()})`;

const WINGET_ID = "--id FantasmaGlad.Bonk -e";

const APT: PackageManager = {
  id: "apt",
  anchor: "apt",
  logo: "debian",
  swaps: true,
  name: "APT",
  scope: "Debian, Ubuntu, Mint",
  os: "linux",
  distros: ["debian"],
  install: `sudo install -d /etc/apt/keyrings
curl -fsSL ${URL}/bonk.gpg | sudo tee /etc/apt/keyrings/bonk.gpg > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/bonk.gpg] ${URL}/debian stable main" | sudo tee /etc/apt/sources.list.d/bonk.list
sudo apt update
sudo apt install bonk`,
  cli: "sudo apt install bonk-cli",
  update: "sudo apt update && sudo apt upgrade bonk",
  remove: `sudo apt remove bonk
sudo rm /etc/apt/sources.list.d/bonk.list /etc/apt/keyrings/bonk.gpg`,
};

export const PACKAGE_MANAGERS: readonly PackageManager[] = [
  APT,
  {
    id: "dnf",
    anchor: "dnf",
    logo: "fedora",
    swaps: true,
    name: "DNF",
    scope: "Fedora, RHEL, Rocky, Alma",
    os: "linux",
    distros: ["fedora"],
    install: `sudo curl -fsSL ${URL}/rpm/bonk.repo -o /etc/yum.repos.d/bonk.repo
sudo dnf install bonk`,
    cli: "sudo dnf install --allowerasing bonk-cli",
    update: "sudo dnf upgrade bonk",
    remove: `sudo dnf remove bonk
sudo rm /etc/yum.repos.d/bonk.repo
${REMOVE_RPM_KEY}`,
  },
  {
    id: "zypper",
    anchor: "zypper",
    logo: "opensuse",
    swaps: true,
    name: "Zypper",
    scope: "openSUSE, SLES",
    os: "linux",
    distros: ["suse"],
    install: `sudo rpm --import ${URL}/bonk.asc
sudo zypper addrepo ${URL}/rpm/bonk.repo
sudo zypper refresh
sudo zypper install bonk`,
    cli: "sudo zypper install bonk-cli",
    update: "sudo zypper update bonk",
    remove: `sudo zypper remove bonk
sudo zypper removerepo bonk
${REMOVE_RPM_KEY}`,
  },
  {
    id: "pacman",
    anchor: "pacman",
    logo: "arch",
    swaps: true,
    name: "pacman",
    scope: "Arch, Manjaro",
    os: "linux",
    distros: ["arch", "manjaro"],
    install: `curl -fsSL ${URL}/bonk.asc | sudo pacman-key --add -
sudo pacman-key --lsign-key ${KEY}
printf '\\n[bonk]\\nSigLevel = Required\\nServer = ${URL}/arch/$arch\\n' | sudo tee -a /etc/pacman.conf
sudo pacman -Syu bonk`,
    cli: "sudo pacman -Syu bonk-cli",
    update: "sudo pacman -Syu",
    remove: `sudo pacman -R bonk
sudo sed -i '/^\\[bonk\\]$/,/^Server *=/d' /etc/pacman.conf
sudo pacman-key --delete ${KEY}`,
  },
  {
    id: "pkg",
    anchor: "freebsd",
    logo: "freebsd",
    swaps: true,
    name: "pkg",
    scope: `${osRange(FREEBSD)}, root`,
    os: "freebsd",
    install: `mkdir -p /usr/local/etc/pkg/keys /usr/local/etc/pkg/repos
fetch -o /usr/local/etc/pkg/keys/bonk.pub ${URL}/bonk-pkg.pub
printf 'bonk: { url: "%s", signature_type: "pubkey", pubkey: "/usr/local/etc/pkg/keys/bonk.pub", enabled: yes }\\n' "${URL}/freebsd/$(uname -p)" > /usr/local/etc/pkg/repos/bonk.conf
pkg install bonk`,
    script: `fetch -o - ${URL}/install.sh | sh`,
    cli: "pkg install bonk-cli",
    update: "pkg upgrade bonk",
    remove: `pkg delete bonk
rm /usr/local/etc/pkg/repos/bonk.conf /usr/local/etc/pkg/keys/bonk.pub`,
  },
  {
    id: "portage",
    anchor: "portage",
    logo: "gentoo",
    swaps: false,
    name: "Portage",
    scope: "Gentoo",
    os: "linux",
    distros: ["gentoo"],
    install: `sudo eselect repository add bonk git ${OVERLAY}.git
sudo emaint sync --repo bonk
sudo emerge --autounmask sys-apps/bonk-bin`,
    cli: "sudo emerge --autounmask sys-apps/bonk-cli-bin",
    update: "sudo emaint sync --repo bonk && sudo emerge --update sys-apps/bonk-bin",
    remove: `sudo emerge --unmerge sys-apps/bonk-bin
sudo eselect repository remove -f bonk`,
  },
  {
    id: "brew",
    anchor: "homebrew",
    logo: "homebrew",
    swaps: false,
    name: "Homebrew",
    scope: `${osRange(MACOS)}, Linux`,
    os: "macos",
    install: "brew install fantasmaglad/bonk/bonk",
    cli: "brew install fantasmaglad/bonk/bonk-cli",
    update: "brew upgrade bonk",
    remove: `brew uninstall bonk
brew untap fantasmaglad/bonk`,
  },
  {
    id: "scoop",
    anchor: "scoop",
    logo: "windows",
    swaps: false,
    name: "Scoop",
    scope: osRange(WINDOWS),
    os: "windows",
    install: `scoop install ${URL}/scoop/bonk.json`,
    cli: `scoop install ${URL}/scoop/bonk-cli.json`,
    update: `scoop uninstall bonk; scoop install ${URL}/scoop/bonk.json`,
    remove: "scoop uninstall bonk",
  },
  {
    id: "winget",
    anchor: "winget",
    logo: "winget",
    name: "winget",
    scope: osRange(WINDOWS),
    os: "windows",
    install: `winget install ${WINGET_ID}`,
    update: `winget upgrade ${WINGET_ID}`,
    remove: `winget uninstall ${WINGET_ID}`,
  },
  {
    ...APT,
    id: "chromebook",
    anchor: "chromebook",
    logo: "linux",
    name: "Chromebook",
    scope: "Crostini (Debian)",
    distros: [],
    status: "shared",
  },
];

const UNIX_INSTALL = `curl -fsSL ${URL}/install.sh | sh`;

export const SCRIPTS = {
  unix: { install: UNIX_INSTALL, remove: "rm ~/.local/bin/bonk" },
  windows: {
    install: `irm ${URL}/install.ps1 | iex`,
    remove: 'Remove-Item -Recurse "$env:LOCALAPPDATA\\Programs\\Bonk"',
  },
  termux: {
    install: UNIX_INSTALL,
    remove: `pkg uninstall bonk
rm "$PREFIX/etc/apt/sources.list.d/bonk.list" "$PREFIX/etc/apt/trusted.gpg.d/bonk.asc"`,
  },
} as const;

export const PACKAGE_SECTIONS = [
  ["termux", "Termux", "Android, APT repository added by install.sh, without root"],
  ["scripts", "Install scripts", "install.sh and install.ps1"],
  [
    "keys",
    "Signing keys",
    "OpenPGP key of the repositories with its fingerprint, and the FreeBSD pkg key",
  ],
] as const;

export const CLI_MANAGERS: readonly CliManager[] = PACKAGE_MANAGERS.filter(
  (manager): manager is CliManager => manager.cli !== undefined,
);

export const REPOSITORIES = PACKAGE_MANAGERS.filter(
  (manager, index) =>
    PACKAGE_MANAGERS.findIndex(({ install }) => install === manager.install) === index,
);
