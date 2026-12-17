import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { commandsDataErrors, readCommandsData } from "./commands-data.mjs";

const entry = { code: "E1003", exit_code: 5, title: "Title", causes: ["Cause"], remedy: "Remedy" };
const valid = () => ({
  version: "1.2.3",
  commands: [
    { path: [], help: "Usage: bonk" },
    { path: ["write"], help: "Usage: bonk write" },
  ],
  errors: [{ ...entry }],
});
const variant = (change) => {
  const data = valid();
  change(data);
  return data;
};

describe("commands data received from the commands job", () => {
  it("accepts the expected shape", () => {
    expect(commandsDataErrors(valid(), "1.2.3")).toEqual([]);
  });

  it.each([
    ["a list instead of an object", [], "expected version, commands and errors only"],
    ["a missing field", variant((d) => delete d.errors), "expected version, commands and errors"],
    ["a field too many", variant((d) => (d.page = "<p>")), "expected version, commands and errors"],
    ["another release", variant((d) => (d.version = "1.2.4")), "version: expected the verified"],
    ["commands as an object", variant((d) => (d.commands = {})), "commands: expected a non-empty"],
    ["no error code", variant((d) => (d.errors = [])), "errors: expected a non-empty list"],
    ["a command field too many", variant((d) => (d.commands[1].html = "x")), "path and help only"],
    ["a command name with markup", variant((d) => (d.commands[1].path = ['a"b'])), "command names"],
    ["no root command first", variant((d) => d.commands.reverse()), "expected the root command"],
    ["an empty help", variant((d) => (d.commands[0].help = "")), "help: expected text"],
    ["an error field too many", variant((d) => (d.errors[0].href = "x")), "remedy only"],
    ["an error code of another form", variant((d) => (d.errors[0].code = "X1")), "E and four"],
    ["an exit status above 255", variant((d) => (d.errors[0].exit_code = 256)), "0 to 255"],
    ["a cause that is not text", variant((d) => (d.errors[0].causes = [1])), "list of texts"],
  ])("refuses %s", (_, data, error) => {
    expect(commandsDataErrors(data, "1.2.3").join("; ")).toContain(error);
  });
});

describe("commands data artifact", () => {
  let dir = "";
  const write = (name, content) => {
    dir = mkdtempSync(join(tmpdir(), "bonk-commands-data-test-"));
    writeFileSync(join(dir, name), content);
  };
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  it("reads commands.json alone", () => {
    write("commands.json", JSON.stringify(valid()));
    expect(readCommandsData(dir, "1.2.3")).toEqual(valid());
  });

  it("refuses another file next to commands.json", () => {
    write("commands.json", JSON.stringify(valid()));
    writeFileSync(join(dir, "index.html"), "<p>");
    expect(() => readCommandsData(dir, "1.2.3")).toThrow("expected commands.json alone");
  });

  it("refuses a file above 1 MiB", () => {
    write("commands.json", " ".repeat(1024 * 1024 + 1));
    expect(() => readCommandsData(dir, "1.2.3")).toThrow("at most 1048576 bytes");
  });

  it("refuses data of another release", () => {
    write("commands.json", JSON.stringify(variant((d) => (d.version = "1.2.4"))));
    expect(() => readCommandsData(dir, "1.2.3")).toThrow("expected the verified release 1.2.3");
  });
});
