import { expect, it } from "vitest";
import { ANDROID, UBUNTU_FINGERPRINT, VAULT, VERIFY, WINDOWS } from "./guideCommands";

const linesOf = (commands: Record<string, { value: string }>) =>
  Object.fromEntries(
    Object.entries(commands)
      .filter(([, { value }]) => !/^(?:#!|param\()/.test(value))
      .map(([name, { value }]) => [name, value]),
  );

it("gives the fingerprint of the key that signs the images of Ubuntu", () => {
  expect(UBUNTU_FINGERPRINT).toBe("843938DF228D22F7B3742BC0D94AA3F0EFE21092");
});

it("gives the commands that verify an ISO", () => {
  expect(linesOf(VERIFY)).toEqual({
    powershell: "Get-FileHash ubuntu.iso",
    prompt: "certutil -hashfile ubuntu.iso SHA256",
    macos: "shasum -a 256 ubuntu.iso",
    linux: "sha256sum ubuntu.iso",
    bonk: "bonk hash ubuntu.iso",
    compareLinux: "sha256sum --check --ignore-missing SHA256SUMS",
    compareMacos: "shasum -a 256 --check --ignore-missing SHA256SUMS",
    write: "bonk disk write <DISK> ubuntu.iso --sha256-file SHA256SUMS --yes",
    keys: `curl -o ubuntu.gpg https://archive.ubuntu.com/ubuntu/project/ubuntu-archive-keyring.gpg
gpg --no-default-keyring --keyring ./ubuntu.gpg --list-keys`,
    signature: `gpgv --keyring ./ubuntu.gpg SHA256SUMS.gpg SHA256SUMS
sha256sum --check --ignore-missing SHA256SUMS`,
  });
});

it("gives the commands of Termux", () => {
  expect(linesOf(ANDROID)).toEqual({
    devices: "termux-usb -l",
    list: "termux-usb -r -E -e 'bonk disk list' /dev/bus/usb/001/002",
    write: "termux-usb -r -E -e 'bonk disk write <DISK> --image <ID> --yes' /dev/bus/usb/001/002",
    jq: "pkg install jq",
    run: "sh phone.sh /dev/bus/usb/001/002 <ID>",
  });
});

it("gives the commands of the Windows drive", () => {
  expect(linesOf(WINDOWS)).toEqual({
    disks: "bonk disk list",
    write: "bonk disk write <DISK> windows.iso --sha256 <HEX> --yes",
    evaluations: "bonk catalog list --family windows",
    image: "bonk disk write <DISK> --image <ID> --yes",
    run: "sh windows-usb.sh <DISK> windows.iso <HEX>",
  });
});

it("gives the commands of the vault", () => {
  expect(linesOf(VAULT)).toEqual({
    family: "bonk disk info debian.iso",
    init: "bonk vault init <DISK> --yes",
    image: "bonk vault add <DISK> --image <ID> --yes",
    file: "bonk hash debian.iso\nbonk vault add <DISK> debian.iso --yes",
    list: "bonk vault list <DISK>",
    run: "sh vault.sh <DISK> <ID> <ID>",
  });
});
