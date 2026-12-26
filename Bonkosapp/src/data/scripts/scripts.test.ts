import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { type Answer, programPath, shellFolder } from "../../test/shell";
import { ANDROID, VAULT, VERIFY, WINDOWS } from "../guideCommands";

const HASH = "ab".repeat(32);
const OTHER = "cd".repeat(32);

let shell: ReturnType<typeof shellFolder>;

beforeEach(() => {
  shell = shellFolder();
  shell.write("verify.sh", VERIFY.script.value);
  shell.write("vault.sh", VAULT.script.value);
  shell.write("windows-usb.sh", WINDOWS.script.value);
  shell.write("write.sh", ANDROID.script.value);
  shell.write("phone.sh", ANDROID.launcher.value);
});

afterEach(() => shell.remove());

describe("verify.sh", () => {
  const report = (path: string, sha256: string) =>
    JSON.stringify({ schema_version: 1, path, size_bytes: 3, sha256 }, null, 2);
  const hashed = (path: string, sha256: string) =>
    shell.answers("bonk", { "hash ": { stdout: report(path, sha256) } });

  it("accepts the expected hash, whatever its case", () => {
    hashed("my image.iso", HASH);
    const { code, stdout, calls } = shell.run("verify.sh", "my image.iso", HASH.toUpperCase());
    expect({ code, stdout }).toEqual({ code: 0, stdout: "OK: my image.iso\n" });
    expect(calls).toEqual(["bonk [hash] [my image.iso] [--json]"]);
  });

  it("refuses another hash", () => {
    hashed("a.iso", OTHER);
    const { code, stdout, stderr } = shell.run("verify.sh", "a.iso", HASH);
    expect({ code, stdout, stderr }).toEqual({ code: 6, stdout: "", stderr: "FAILED: a.iso\n" });
  });

  it.each([HASH, `"sha256": "${HASH}"`])("refuses a file named after the hash: %s", (name) => {
    hashed(name, OTHER);
    expect(shell.run("verify.sh", name, HASH).code).toBe(6);
  });

  it("keeps the code of bonk", () => {
    shell.answers("bonk", { "hash ": { code: 6 } });
    expect(shell.run("verify.sh", "none.iso", HASH).code).toBe(6);
  });

  it("fails without bonk", () => {
    expect(shell.run("verify.sh", "a.iso", HASH)).toMatchObject({ code: 127, stdout: "" });
  });

  it.each([[[]], [["a.iso"]], [["a.iso", "ab"]]])("asks for a file and a hash: %j", (args) => {
    hashed("a.iso", HASH);
    const { code, stderr, calls } = shell.run("verify.sh", ...args);
    expect({ code, stderr, calls }).toEqual({
      code: 2,
      stderr: "usage: verify.sh <FILE> <SHA-256>\n",
      calls: [],
    });
  });
});

describe("vault.sh", () => {
  const vault = (answers: Record<string, Answer> = {}) =>
    shell.answers("bonk", {
      ...answers,
      "catalog download ": { stdout: "{}" },
      "vault init ": { stdout: "{}" },
      "vault add ": { stdout: "{}" },
      "vault list ": { stdout: "listed" },
      ...answers,
    });
  const downloads = ["bonk [catalog] [download] [one] [--json]"];
  const erase = "bonk [vault] [init] [disk] [--yes] [--json]";

  it("checks every image before it erases the drive, then adds each one", () => {
    vault();
    const { code, stdout, calls } = shell.run("vault.sh", "disk", "one", "two");
    expect({ code, stdout }).toEqual({ code: 0, stdout: "listed" });
    expect(calls).toEqual([
      ...downloads,
      "bonk [catalog] [download] [two] [--json]",
      erase,
      "bonk [vault] [add] [disk] [--image] [one] [--yes] [--json]",
      "bonk [vault] [add] [disk] [--image] [two] [--yes] [--json]",
      "bonk [vault] [list] [disk] [--json]",
    ]);
  });

  it("erases nothing when an image is unknown", () => {
    vault({ "catalog download two": { code: 2 } });
    const { code, calls } = shell.run("vault.sh", "disk", "one", "two");
    expect(code).toBe(2);
    expect(calls.join("\n")).not.toContain("[vault]");
  });

  it("adds nothing when the drive is refused", () => {
    vault({ "vault init ": { code: 3 } });
    const { code, calls } = shell.run("vault.sh", "disk", "one");
    expect(code).toBe(3);
    expect(calls).toEqual([...downloads, erase]);
  });

  it("stops at the first image that is not added", () => {
    vault({ "vault add disk --image one": { code: 1 } });
    const { code, calls } = shell.run("vault.sh", "disk", "one", "two");
    expect(code).toBe(1);
    expect(calls.at(-1)).toBe("bonk [vault] [add] [disk] [--image] [one] [--yes] [--json]");
  });

  it("fails without bonk", () => {
    expect(shell.run("vault.sh", "disk", "one").code).toBe(127);
  });

  it.each([[[]], [["disk"]]])("asks for a drive and an image: %j", (args) => {
    vault();
    const { code, stderr, calls } = shell.run("vault.sh", ...args);
    expect({ code, stderr, calls }).toEqual({
      code: 2,
      stderr: "usage: vault.sh <DISK> <ID>...\n",
      calls: [],
    });
  });
});

describe("windows-usb.sh", () => {
  const written = (answer: Answer) => shell.answers("bonk", { "disk write ": answer });

  it("gives the hash and the confirmation, and keeps the result", () => {
    written({ stdout: "{}" });
    const { code, stdout, calls } = shell.run("windows-usb.sh", "disk", "win 11.iso", HASH);
    expect({ code, stdout }).toEqual({ code: 0, stdout: "written and read back: disk\n" });
    expect(calls).toEqual([
      `bonk [disk] [write] [disk] [win 11.iso] [--sha256] [${HASH}] [--mode] [extract] [--yes] [--json]`,
    ]);
    expect(shell.read("result.json")).toBe("{}");
  });

  it.each([
    [1, "failed: disk"],
    [3, "disk refused: disk"],
    [4, "read-back differs: disk"],
    [6, "not written: win.iso"],
  ])("ends with the code of bonk: %i", (failure, said) => {
    written({ code: failure });
    const { code, stdout, stderr } = shell.run("windows-usb.sh", "disk", "win.iso", HASH);
    expect({ code, stdout, stderr }).toEqual({ code: failure, stdout: "", stderr: `${said}\n` });
  });

  it("fails without bonk", () => {
    expect(shell.run("windows-usb.sh", "disk", "win.iso", HASH).code).toBe(127);
  });

  it.each([[[]], [["disk"]], [["disk", "win.iso"]]])("asks for three arguments: %j", (args) => {
    written({});
    const { code, stderr, calls } = shell.run("windows-usb.sh", ...args);
    expect({ code, stderr, calls }).toEqual({
      code: 2,
      stderr: "usage: windows-usb.sh <DISK> <ISO> <SHA-256>\n",
      calls: [],
    });
  });
});

const FILTER = "if (.disks | length) == 1 then .disks[0].id else empty end";
const STAND_IN = `
const [option, filter] = process.argv.slice(2);
if (option !== "-r" || filter !== ${JSON.stringify(FILTER)}) process.exit(3);
const { disks } = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
if (disks.length === 1) console.log(disks[0].id);
`;

describe.each([
  { reader: "a stand-in for jq", absent: false },
  { reader: "jq", absent: !programPath("jq") },
])("write.sh and phone.sh, with $reader", ({ reader, absent }) => {
  const listed = (...ids: string[]): Answer => ({
    stdout: JSON.stringify({ schema_version: 1, disks: ids.map((id) => ({ id })) }),
  });
  const drives = (list: Answer, write: Answer = { stdout: "{}" }) =>
    shell.answers("bonk", { "disk list ": list, "disk write ": write });
  const list = "bonk [disk] [list] [--json]";
  const write = "bonk [disk] [write] [stick] [--image] [debian] [--yes] [--json]";

  beforeEach(() => {
    if (reader === "jq") {
      if (!absent) {
        shell.link("jq");
      }
    } else {
      shell.write("jq.cjs", STAND_IN);
      shell.program("jq", `exec '${process.execPath}' jq.cjs "$@"`);
    }
    shell.answers("termux-wake-lock", { "": {} });
    shell.answers("termux-wake-unlock", { "": {} });
    shell.program("termux-usb", 'sh -c "$4"');
  });

  it.skipIf(absent)("writes to the only drive", () => {
    drives(listed("stick"));
    const { code, calls } = shell.run("write.sh", "--image", "debian");
    expect(code).toBe(0);
    expect(calls).toEqual([list, write]);
    expect(shell.read("result.json")).toBe("{}");
  });

  it.skipIf(absent).each([[[]], [["stick", "other"]]])("writes nothing with drives %j", (ids) => {
    drives(listed(...ids));
    const { code, stderr, calls } = shell.run("write.sh", "--image", "debian");
    expect({ code, stderr, calls }).toEqual({
      code: 1,
      stderr: "one drive expected\n",
      calls: [list],
    });
  });

  it.skipIf(absent)("keeps the code of bonk", () => {
    drives({ code: 1 });
    expect(shell.run("write.sh", "--image", "debian")).toMatchObject({ code: 1, calls: [list] });
    drives(listed("stick"), { code: 4 });
    expect(shell.run("write.sh", "--image", "debian").code).toBe(4);
  });

  it.skipIf(absent)("keeps the phone awake during the write", () => {
    drives(listed("stick"));
    const { code, calls } = shell.run("phone.sh", "/dev/bus/usb/001/002", "debian");
    expect(code).toBe(0);
    expect(calls).toEqual(["termux-wake-lock []", list, write, "termux-wake-unlock []"]);
  });

  it.skipIf(absent)("hands over the code of a write that fails", () => {
    drives(listed("stick"), { code: 6 });
    const { code, calls } = shell.run("phone.sh", "/dev/bus/usb/001/002", "debian");
    expect(code).toBe(6);
    expect(calls.at(-1)).toBe("termux-wake-unlock []");
  });
});

describe("write.sh and phone.sh", () => {
  beforeEach(() => {
    shell.answers("termux-wake-lock", { "": {} });
    shell.answers("termux-wake-unlock", { "": {} });
  });

  it("write nothing without bonk or without jq", () => {
    expect(shell.run("write.sh", "--image", "debian").code).toBe(127);
    shell.answers("bonk", { "disk list ": { stdout: "{}" } });
    const { code, calls } = shell.run("write.sh", "--image", "debian");
    expect(code).toBe(127);
    expect(calls).toEqual(["bonk [disk] [list] [--json]"]);
  });

  it("fail when Android refuses the drive", () => {
    shell.program("termux-usb", "echo 'Permission denied.'; exit 1");
    expect(shell.run("phone.sh", "/dev/bus/usb/001/002", "debian").code).toBe(1);
  });

  it("fail when nothing was written, even after an earlier write", () => {
    shell.write("result.json", "{}");
    shell.program("termux-usb", "exit 0");
    expect(shell.run("phone.sh", "/dev/bus/usb/001/002", "debian").code).toBe(1);
  });

  it.each([[[]], [["/dev/bus/usb/001/002"]]])("ask for a drive and an image: %j", (args) => {
    const { code, stderr, calls } = shell.run("phone.sh", ...args);
    expect({ code, stderr, calls }).toEqual({
      code: 2,
      stderr: "usage: phone.sh <DEVICE> <ID>\n",
      calls: [],
    });
  });
});

describe("verify.ps1", () => {
  const lines = VERIFY.scriptWindows.value.split("\n");
  const at = (line: string) => {
    expect(lines).toContain(line);
    return lines.indexOf(line);
  };

  it("stops on any error, with a code other than 0", () => {
    expect(lines[0]).toBe("param([string]$Iso, [string]$Sha256)");
    expect(lines[1]).toBe('$ErrorActionPreference = "Stop"');
    expect(lines[2]).toBe("trap { [Console]::Error.WriteLine($_); exit 1 }");
  });

  it("checks the argument, the code of bonk, then the hash, before it says OK", () => {
    const order = [
      "if ($Sha256.Length -ne 64) {",
      "$report = bonk hash $Iso --json",
      "if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }",
      "if (($report | ConvertFrom-Json).sha256 -ne $Sha256) {",
      '"OK: $Iso"',
    ].map(at);
    expect(order).toEqual(order.toSorted((a, b) => a - b));
    expect(order.at(-1)).toBe(lines.length - 1);
    expect(lines.filter((line) => line.startsWith("  exit "))).toEqual(["  exit 2", "  exit 6"]);
  });
});
