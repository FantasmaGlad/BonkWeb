import { spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export type Answer = { code?: number; stdout?: string };

const UTILITIES = ["sh", "cat", "rm", "tr"];

export const programPath = (name: string): string | undefined =>
  (process.env.PATH ?? "")
    .split(":")
    .map((folder) => join(folder, name))
    .find((path) => existsSync(path));

const quote = (text: string): string => `'${text.replaceAll("'", "'\\''")}'`;

export const shellFolder = () => {
  const folder = mkdtempSync(join(tmpdir(), "bonk-guide-"));
  const bin = join(folder, "bin");
  const calls = join(folder, "calls");
  mkdirSync(bin);

  const link = (name: string) => {
    const path = programPath(name);
    if (!path) {
      throw new Error(`${name}: not found`);
    }
    symlinkSync(path, join(bin, name));
  };
  UTILITIES.forEach(link);

  const program = (name: string, body: string) => {
    writeFileSync(join(bin, name), `#!/bin/sh\n${body}\n`);
    chmodSync(join(bin, name), 0o755);
  };

  return {
    link,
    program,
    answers: (name: string, answers: Record<string, Answer>) => {
      const cases = Object.entries(answers).map(
        ([start, { code = 0, stdout = "" }]) =>
          `${quote(start)}*) printf '%s' ${quote(stdout)}; exit ${code} ;;`,
      );
      program(
        name,
        [
          `{ printf '%s' ${quote(name)}; printf ' [%s]' "$@"; echo; } >> ${quote(calls)}`,
          'case "$*" in',
          ...cases,
          "esac",
          "exit 99",
        ].join("\n"),
      );
    },
    write: (name: string, content: string) => writeFileSync(join(folder, name), content),
    folder: (name: string) => mkdirSync(join(folder, name)),
    list: () => readdirSync(folder),
    read: (name: string) => readFileSync(join(folder, name), "utf8"),
    run: (script: string, ...args: string[]) => {
      const { status, stdout, stderr } = spawnSync("/bin/sh", [script, ...args], {
        cwd: folder,
        env: { PATH: bin },
        encoding: "utf8",
      });
      return {
        code: status,
        stdout,
        stderr,
        calls: existsSync(calls) ? readFileSync(calls, "utf8").trimEnd().split("\n") : [],
      };
    },
    remove: () => rmSync(folder, { recursive: true, force: true }),
  };
};
