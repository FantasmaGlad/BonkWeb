import type { GuideBlock } from "../types/guide";
import phoneSh from "./scripts/phone.sh?raw";
import vaultSh from "./scripts/vault.sh?raw";
import verifyPs1 from "./scripts/verify.ps1?raw";
import verifySh from "./scripts/verify.sh?raw";
import windowsUsbSh from "./scripts/windows-usb.sh?raw";
import writeSh from "./scripts/write.sh?raw";
import writeManySh from "./scripts/write-many.sh?raw";
import { TERMUX_DEVICES, throughTermux } from "./termux";

type CommandBlock = Extract<GuideBlock, { kind: "command" }>;

const command = (...lines: string[]): CommandBlock => ({
  kind: "command",
  value: lines.join("\n").trimEnd(),
});

export const VERIFY = {
  powershell: command("Get-FileHash ubuntu.iso"),
  prompt: command("certutil -hashfile ubuntu.iso SHA256"),
  macos: command("shasum -a 256 ubuntu.iso"),
  linux: command("sha256sum ubuntu.iso"),
  bonk: command("bonk hash ubuntu.iso"),
  compareLinux: command("sha256sum --check --ignore-missing SHA256SUMS"),
  compareMacos: command("shasum -a 256 --check --ignore-missing SHA256SUMS"),
  write: command("bonk disk write <DISK> ubuntu.iso --sha256-file SHA256SUMS --yes"),
  keys: command(
    "curl -o ubuntu.gpg https://archive.ubuntu.com/ubuntu/project/ubuntu-archive-keyring.gpg",
    "gpg --no-default-keyring --keyring ./ubuntu.gpg --list-keys",
  ),
  signature: command(
    "gpgv --keyring ./ubuntu.gpg SHA256SUMS.gpg SHA256SUMS",
    "sha256sum --check --ignore-missing SHA256SUMS",
  ),
  script: command(verifySh),
  scriptWindows: command(verifyPs1),
};

export const UBUNTU_FINGERPRINT = "843938DF228D22F7B3742BC0D94AA3F0EFE21092";
export const UBUNTU_CHECK =
  "https://documentation.ubuntu.com/security/software-integrity/image-verification/";

export const ANDROID = {
  devices: command(TERMUX_DEVICES),
  list: command(throughTermux("bonk disk list")),
  write: command(throughTermux("bonk disk write <DISK> --image <ID> --yes")),
  jq: command("pkg install jq"),
  script: command(writeSh),
  launcher: command(phoneSh),
  run: command("sh phone.sh /dev/bus/usb/001/002 <ID>"),
};

export const WINDOWS = {
  disks: command("bonk disk list"),
  write: command("bonk disk write <DISK> windows.iso --sha256 <HEX> --yes"),
  evaluations: command("bonk catalog list --family windows"),
  image: command("bonk disk write <DISK> --image <ID> --yes"),
  script: command(windowsUsbSh),
  run: command("sh windows-usb.sh <DISK> windows.iso <HEX>"),
};

export const RETAIL_PAGE = "https://www.microsoft.com/software-download/windows11";
export const REVOCATION_PAGE =
  "https://support.microsoft.com/en-us/topic/how-to-manage-the-windows-boot-manager-revocations-for-secure-boot-changes-associated-with-cve-2023-24932-41a975df-beb2-40c1-99a3-b3ff139f832d";

export const VAULT = {
  family: command("bonk disk info debian.iso"),
  init: command("bonk vault init <DISK> --yes"),
  image: command("bonk vault add <DISK> --image <ID> --yes"),
  file: command("bonk hash debian.iso", "bonk vault add <DISK> debian.iso --yes"),
  list: command("bonk vault list <DISK>"),
  script: command(vaultSh),
  run: command("sh vault.sh <DISK> <ID> <ID>"),
};

export const REUSE = {
  disks: command("bonk disk list"),
  plan: command("bonk format <DISK> --dry-run"),
  format: command("bonk format <DISK> --label DATA --yes"),
};

export const AUTOMATE = {
  list: command("bonk disk list --json"),
  schema: command("bonk schema write"),
  explain: command("bonk explain E3005"),
  hash: command("bonk disk write <DISK> image.iso --sha256 <HEX> --yes --json"),
  sums: command("bonk disk write <DISK> image.iso --sha256-file SHA256SUMS --yes --json"),
  dryRun: command("bonk disk write <DISK> --image <ID> --dry-run --json"),
  simulate: command(
    "bonk disk write --simulate drive.img image.iso --size 16000000000 --yes --json",
  ),
  capture: command("bonk diagnose --capture --output report.json"),
  replay: command("bonk disk list --fixture report.json --json"),
  progress: command("bonk disk write <DISK> --image <ID> --yes --progress json"),
  serve: command(`echo '{"id":1,"method":"methods"}' | bonk serve`),
  disks: command("bonk disk list"),
  script: command(writeManySh),
  run: command("sh write-many.sh <ID> drives.txt 4"),
};
