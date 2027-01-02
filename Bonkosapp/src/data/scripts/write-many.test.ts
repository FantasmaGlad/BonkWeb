import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { programPath, shellFolder } from "../../test/shell";
import { AUTOMATE } from "../guideCommands";

const DISKS = ["usb-a-0:0", "usb-b-0:0", "usb-c-0:0", "usb-d-0:0", "usb-e-0:0"];
const RESULT = '{"event":"result"}';
const USAGE = "usage: write-many.sh <ID> <LIST> <AT-ONCE>, from 1 to 99 at once\n";
const TWINS = "two drives have this identifier, unplug the other one";

const BONK = `
cat > /dev/null
printf '%s\\n' "$*" >> calls
count() { grep -c '' "$1"; }
case "$1 $2" in
  "disk list")
    if [ -e hold-list ]; then
      echo held > held
      until [ -e resume ]; do sleep 0.02; done
    fi
    cat present.json
    if [ -e next.json ]; then mv next.json present.json; fi ;;
  "catalog download")
    if [ -e hold-second-list ]; then mv hold-second-list hold-list; fi
    if [ -e next.txt ]; then mv next.txt drives.txt; fi
    if [ -e no-mark ]; then ln -s missing/stop "$(echo results-*)/stop"; fi
    echo '{}'; exit "$(cat download)" ;;
  "disk write")
    trap 'echo "$3" >> cancelled; exit 5' TERM
    mkdir "busy/$3"
    echo "$3" >> started
    ls busy | count - >> peaks
    tries=0
    while [ "$(count started)" -lt "$(cat together)" ] || [ -e "hold-$3" ]; do
      tries=$((tries + 1))
      [ "$tries" -lt 150 ] || exit 9
      sleep 0.02
    done
    sleep 0.05
    rm -r "busy/$3"
    echo '{"event":"progress"}'
    if [ -e "code-$3" ]; then
      echo "the reason [E4002]" >&2
      echo '{"event":"error"}'
      exit "$(cat "code-$3")"
    fi
    echo '${RESULT}'
    echo "$3" >> ended ;;
esac`;

const COUNT = `
if [ -e hold-count ]; then
  echo counting > counting
  until [ -e resume ]; do sleep 0.02; done
fi
exec '${programPath("wc")}' "$@"`;

const SHELLS = [["sh"], ["bash"], ["busybox", "sh"]].flatMap(([name = "", ...applet]) => {
  const path = programPath(name);
  return path ? [{ name, interpreter: [path, ...applet] as [string, ...string[]] }] : [];
});

describe.each(SHELLS)("write-many.sh with $name", ({ interpreter }) => {
  let shell: ReturnType<typeof shellFolder>;

  const present = (name: string, disks: readonly string[]) =>
    shell.write(
      name,
      JSON.stringify({ schema_version: 1, disks: disks.map((id) => ({ id })) }, null, 2),
    );

  beforeEach(() => {
    shell = shellFolder(interpreter);
    for (const name of ["sort", "uniq", "date", "mkdir", "mv", "ls", "ln", "grep", "sleep"]) {
      shell.link(name);
    }
    shell.program("wc", COUNT);
    shell.write("write-many.sh", AUTOMATE.script.value);
    present("present.json", DISKS);
    shell.write("download", "0");
    shell.write("together", "1");
    shell.folder("busy");
    shell.program("bonk", BONK);
  });

  afterEach(() => shell.remove());

  const lines = (name: string): string[] =>
    shell.list().includes(name.split("/")[0] ?? name) ? shell.read(name).trimEnd().split("\n") : [];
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

  it("checks the image once, then writes each listed drive once and keeps its result", () => {
    const { code, stdout, stderr } = run(DISKS);
    expect({ code, stderr }).toEqual({ code: 0, stderr: "" });
    const said = stdout.trimEnd().split("\n");
    expect(said.at(-1)).toBe("5 of 5 drives written and read back");
    expect(said.slice(0, -1).toSorted()).toEqual(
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
    ["3", 3],
    ["9", 5],
    ["99", 5],
  ])("writes %s drives at once, never more", (atOnce, most) => {
    shell.write("together", `${most}`);
    expect(run(DISKS, atOnce).code).toBe(0);
    expect(writes().length).toBe(5);
    expect(Math.max(...lines("peaks").map(Number))).toBe(most);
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
    [["usb-a-0:0", "--simulate"], "not an identifier: --simulate\n"],
    [["usb-a-0:0", "usb-b-0:0", "usb-a-0:0"], "listed twice: usb-a-0:0\n"],
    [["usb-a-0:0\r", "usb-b-0:0\r"], "Windows line endings (CR LF) in the list: save it with LF\n"],
  ])("writes nothing with the list %j", (disks, said) => {
    shell.write("drives.txt", `${disks.join("\n")}\n`);
    const { code, stderr } = shell.run("write-many.sh", "debian", "drives.txt", "2");
    expect({ code, stderr }).toEqual({ code: 1, stderr: said });
    expect(lines("calls")).toEqual(["disk list --json"]);
  });

  it("writes nothing when two drives share a listed identifier", () => {
    present("present.json", ["usb-a-0:0", "usb-b-0:0", "usb-a-0:0"]);
    const { code, stderr } = run(["usb-b-0:0", "usb-a-0:0"]);
    expect({ code, stderr }).toEqual({ code: 1, stderr: `${TWINS}: usb-a-0:0\n` });
    expect(writes()).toEqual([]);
  });

  it("writes a drive beside two others that share an identifier", () => {
    present("present.json", ["usb-a-0:0", "usb-b-0:0", "usb-a-0:0"]);
    expect(run(["usb-b-0:0"]).code).toBe(0);
  });

  it.each([
    ["shares its identifier", [...DISKS, "usb-a-0:0"], TWINS],
    ["is absent", DISKS.slice(1), "unknown drive"],
  ])("does not write a drive that %s since the start", (_, disks, said) => {
    present("next.json", disks);
    const { code, stdout, stderr } = run(["usb-a-0:0", "usb-b-0:0"], "1");
    expect({ code, stderr }).toEqual({ code: 1, stderr: `${said}: usb-a-0:0\n` });
    expect(stdout).toContain("1 of 2 drives written and read back\n");
    expect(writes()).toEqual(["disk write usb-b-0:0 --image debian --yes --progress json"]);
  });

  it("follows the list it checked, not the file changed since", () => {
    shell.write("next.txt", "usb-d-0:0\nusb-e-0:0\n");
    expect(run(["usb-a-0:0", "usb-b-0:0"], "1").code).toBe(0);
    expect(lines("started")).toEqual(["usb-a-0:0", "usb-b-0:0"]);
  });

  it("writes nothing when the image is not downloaded", () => {
    shell.write("download", "6");
    expect(run(DISKS).code).toBe(6);
    expect(writes()).toEqual([]);
  });

  it("fails when one drive fails, still writes the others and keeps the reason", () => {
    shell.write("code-usb-b-0:0", "4");
    const { code, stdout, stderr } = run(DISKS);
    expect({ code, stderr }).toEqual({ code: 1, stderr: "failed, code 4: usb-b-0:0\n" });
    expect(stdout).toContain("4 of 5 drives written and read back\n");
    expect(writes().length).toBe(5);
    expect(lines(`${results()}/usb-b-0:0.jsonl`).at(-1)).toBe('{"event":"error"}');
    expect(lines(`${results()}/usb-b-0:0.log`)).toEqual(["the reason [E4002]"]);
  });

  it("starts no other drive after a cancelled write", () => {
    shell.write("code-usb-a-0:0", "5");
    expect(run(DISKS, "1").code).toBe(1);
    expect(writes().length).toBe(1);
  });

  it.each([
    ["SIGINT", "group", 130],
    ["SIGQUIT", "group", 131],
    ["SIGHUP", "group", 129],
    ["SIGINT", "script", 130],
    ["SIGTERM", "script", 143],
  ] as const)("stops the writes and starts no other after %s to the %s", async (name, to, code) => {
    shell.write("drives.txt", DISKS.join("\n"));
    shell.write("hold-usb-a-0:0", "");
    shell.write("hold-usb-b-0:0", "");
    const { signal, exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "2");
    await vi.waitFor(() => expect(lines("started").length).toBe(2), { timeout: 3000 });
    signal(name, to);
    expect(await exited).toBe(code);
    expect(lines("cancelled").toSorted()).toEqual(["usb-a-0:0", "usb-b-0:0"]);
    expect(await closed).toContain("0 of 5 drives written and read back\n");
    expect(writes().length).toBe(2);
  });

  it.each([
    ["SIGINT", 130],
    ["SIGTERM", 143],
  ] as const)(
    "stops every write after %s even when it cannot leave its mark",
    async (name, code) => {
      shell.write("drives.txt", DISKS.join("\n"));
      shell.write("no-mark", "");
      shell.write("hold-usb-a-0:0", "");
      shell.write("hold-usb-b-0:0", "");
      const { signal, exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "2");
      await vi.waitFor(() => expect(lines("started").length).toBe(2), { timeout: 3000 });
      signal(name, "script");
      expect(await exited).toBe(code);
      expect(await closed).toContain("0 of 5 drives written and read back\n");
      expect(lines("cancelled").toSorted()).toEqual(["usb-a-0:0", "usb-b-0:0"]);
      expect(writes().length).toBe(2);
    },
  );

  it("stops a part that had just been started when the stop came", async () => {
    const noted = '  shares="$shares $!"';
    expect(AUTOMATE.script.value.split(noted).length).toBe(2);
    shell.write(
      "write-many.sh",
      AUTOMATE.script.value.replace(
        noted,
        () =>
          `  until [ -e started ]; do sleep 0.02; done\n  [ "$share" -ne 1 ] || kill $$\n${noted}`,
      ),
    );
    shell.write("drives.txt", DISKS.join("\n"));
    shell.write("hold-usb-a-0:0", "");
    const { exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "2");
    expect(await exited).toBe(143);
    expect(await closed).toContain("0 of 5 drives written and read back\n");
    expect(lines("cancelled")).toEqual(["usb-a-0:0"]);
    expect(writes().length).toBe(1);
  });

  it("gives the whole count after a second Ctrl+C", async () => {
    const counted = "$(wc -l ";
    expect(AUTOMATE.script.value.split(counted).length).toBe(2);
    shell.write(
      "write-many.sh",
      AUTOMATE.script.value.replace(counted, () => "$(bin/wc -l "),
    );
    shell.write("drives.txt", DISKS.join("\n"));
    shell.write("hold-count", "");
    shell.write("hold-usb-b-0:0", "");
    shell.write("hold-usb-c-0:0", "");
    const { signal, exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "2");
    await vi.waitFor(() => expect(lines("started").length).toBe(3), { timeout: 3000 });
    signal("SIGINT", "group");
    await vi.waitFor(() => expect(shell.list()).toContain("counting"), { timeout: 3000 });
    signal("SIGINT", "group");
    shell.write("resume", "");
    expect(await exited).toBe(130);
    expect(await closed).toContain("1 of 5 drives written and read back\n");
  });

  it("does not start the write whose drive was being checked at the stop", async () => {
    shell.write("drives.txt", DISKS.join("\n"));
    shell.write("hold-second-list", "");
    const { signal, exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "1");
    await vi.waitFor(() => expect(shell.list()).toContain("held"), { timeout: 3000 });
    signal("SIGTERM", "script");
    await vi.waitFor(() => expect(shell.read(`${results()}/stop`)).toBe(""), { timeout: 3000 });
    shell.write("resume", "");
    expect(await exited).toBe(143);
    expect(await closed).toContain("0 of 5 drives written and read back\n");
    expect(writes()).toEqual([]);
  });

  it("waits for the end of the writes after a part of the list is done", async () => {
    shell.write("drives.txt", DISKS.join("\n"));
    shell.write("hold-usb-d-0:0", "");
    shell.write("hold-usb-e-0:0", "");
    const { signal, exited, closed } = shell.start("write-many.sh", "debian", "drives.txt", "5");
    await vi.waitFor(() => expect(lines("ended").length).toBe(3), { timeout: 3000 });
    await vi.waitFor(() => expect(lines("started").length).toBe(5), { timeout: 3000 });
    signal("SIGINT", "group");
    expect(await exited).toBe(130);
    expect(lines("cancelled").toSorted()).toEqual(["usb-d-0:0", "usb-e-0:0"]);
    expect(await closed).toContain("3 of 5 drives written and read back\n");
  });

  it.each([[[]], [["debian"]], [["debian", "drives.txt"]], [["debian", "drives.txt", "2", "3"]]])(
    "asks for its arguments: %j",
    (args) => {
      shell.write("drives.txt", DISKS.join("\n"));
      expect(shell.run("write-many.sh", ...args)).toMatchObject({ code: 2, stderr: USAGE });
    },
  );

  it.each(["0", "00", "two", "-1", "", "2x", "1.5", "100", "99999999999999999999"])(
    "refuses the number of drives at once %j",
    (atOnce) => {
      const { code, stderr } = run(DISKS, atOnce);
      expect({ code, stderr }).toEqual({ code: 2, stderr: USAGE });
      expect(lines("calls")).toEqual([]);
    },
  );

  it("refuses an empty or missing list", () => {
    expect(run([]).code).toBe(2);
    expect(shell.run("write-many.sh", "debian", "none.txt", "2").code).toBe(2);
  });
});
