import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { shellFolder } from "../../test/shell";
import { AUTOMATE } from "../guideCommands";

const DISKS = ["usb-a-0:0", "usb-b-0:0", "usb-c-0:0", "usb-d-0:0", "usb-e-0:0"];
const PRESENT = JSON.stringify({ schema_version: 1, disks: DISKS.map((id) => ({ id })) }, null, 2);
const RESULT = '{"event":"result"}';

const BONK = `
printf '%s\\n' "$*" >> calls
case "$1 $2" in
  "disk list") cat present.json ;;
  "catalog download") echo '{}'; exit "$(cat download)" ;;
  "disk write")
    mkdir "busy/$3"
    ls busy | wc -l >> peaks
    sleep 0.1
    rm -r "busy/$3"
    echo '{"event":"progress"}'
    if [ -e "code-$3" ]; then echo '{"event":"error"}'; exit "$(cat "code-$3")"; fi
    echo '${RESULT}' ;;
esac`;

let shell: ReturnType<typeof shellFolder>;

beforeEach(() => {
  shell = shellFolder();
  for (const name of ["sort", "uniq", "date", "mkdir", "ls", "wc", "sleep"]) {
    shell.link(name);
  }
  shell.write("write-many.sh", AUTOMATE.script.value);
  shell.write("present.json", PRESENT);
  shell.write("download", "0");
  shell.folder("busy");
  shell.program("bonk", BONK);
});

afterEach(() => shell.remove());

const lines = (name: string): string[] => shell.read(name).trimEnd().split("\n");
const writes = (): string[] => lines("calls").filter((call) => call.startsWith("disk write"));
const run = (disks: readonly string[], atOnce = "2") => {
  shell.write("drives.txt", disks.join("\n"));
  return shell.run("write-many.sh", "debian", "drives.txt", atOnce);
};
const results = (): string => {
  const [folder, ...more] = shell.list().filter((name) => name.startsWith("results-"));
  expect(more).toEqual([]);
  return folder ?? "no result";
};

describe("write-many.sh", () => {
  it("checks the image once, then writes each listed drive once and keeps its result", () => {
    const { code, stdout, stderr } = run(DISKS);
    expect({ code, stderr }).toEqual({ code: 0, stderr: "" });
    expect(stdout.trimEnd().split("\n").toSorted()).toEqual(
      DISKS.map((disk) => `written and read back: ${disk}`),
    );
    expect(lines("calls").slice(0, 2)).toEqual([
      "disk list --json",
      "catalog download debian --json",
    ]);
    expect(writes().toSorted()).toEqual(
      DISKS.map((disk) => `disk write ${disk} --image debian --yes --progress json`),
    );
    for (const disk of DISKS) {
      expect(lines(`${results()}/${disk}.jsonl`).at(-1)).toBe(RESULT);
    }
  });

  it.each([
    ["1", 1],
    ["2", 2],
    ["9", 5],
  ])("writes %s drives at once at most", (atOnce, most) => {
    expect(run(DISKS, atOnce).code).toBe(0);
    expect(writes().length).toBe(5);
    expect(Math.max(...lines("peaks").map(Number))).toBeLessThanOrEqual(most);
  });

  it("writes only the listed drives", () => {
    expect(run(["usb-c-0:0"]).code).toBe(0);
    expect(writes()).toEqual(["disk write usb-c-0:0 --image debian --yes --progress json"]);
  });

  it.each([
    [["usb-a-0:0", "usb-z-0:0"], "unknown drive: usb-z-0:0\n"],
    [["usb-a-0:0", "usb-a"], "unknown drive: usb-a\n"],
    [["usb-a-0:0", "", "usb-b-0:0"], "unknown drive: \n"],
    [["usb-a-0:0", "*"], "unknown drive: *\n"],
    [["usb-a-0:0", "usb-b-0:0", "usb-a-0:0"], "listed twice: usb-a-0:0\n"],
  ])("writes nothing with the list %j", (disks, said) => {
    shell.write("drives.txt", `${disks.join("\n")}\n`);
    const { code, stderr } = shell.run("write-many.sh", "debian", "drives.txt", "2");
    expect({ code, stderr }).toEqual({ code: 1, stderr: said });
    expect(shell.list().filter((name) => name.startsWith("results-"))).toEqual([]);
    expect(shell.list().includes("calls") ? writes() : []).toEqual([]);
  });

  it("writes nothing when the image is not downloaded", () => {
    shell.write("download", "6");
    expect(run(DISKS).code).toBe(6);
    expect(writes()).toEqual([]);
  });

  it("fails when one drive fails, and still writes the others", () => {
    shell.write("code-usb-b-0:0", "4");
    const { code, stderr } = run(DISKS);
    expect({ code, stderr }).toEqual({ code: 1, stderr: "failed, code 4: usb-b-0:0\n" });
    expect(writes().length).toBe(5);
    expect(lines(`${results()}/usb-b-0:0.jsonl`).at(-1)).toBe('{"event":"error"}');
  });

  it("starts no other drive after a cancelled write", () => {
    shell.write("code-usb-a-0:0", "5");
    expect(run(DISKS, "1").code).toBe(1);
    expect(writes().length).toBe(1);
  });

  it.each([[[]], [["debian"]], [["debian", "drives.txt"]]])(
    "asks for its arguments: %j",
    (args) => {
      shell.write("drives.txt", DISKS.join("\n"));
      expect(shell.run("write-many.sh", ...args)).toMatchObject({
        code: 2,
        stderr: "usage: write-many.sh <ID> <LIST> <AT-ONCE>\n",
      });
    },
  );

  it.each(["0", "two", "-1", "", "2x"])("refuses the number of drives at once %j", (atOnce) => {
    expect(run(DISKS, atOnce).code).toBe(2);
  });

  it("refuses an empty or missing list", () => {
    expect(run([]).code).toBe(2);
    expect(shell.run("write-many.sh", "debian", "none.txt", "2").code).toBe(2);
  });
});
