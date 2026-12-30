import { spawn, spawnSync } from "node:child_process";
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

const isRunning = (group: number): boolean => {
  try {
    return process.kill(-group, 0);
  } catch {
    return false;
  }
};

const startGroup = (shell: string, args: readonly string[], cwd: string, path: string) => {
  const child = spawn(shell, args, {
    cwd,
    env: { PATH: path },
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
  });
  const group = child.pid;
  if (group === undefined) {
    throw new Error(`${shell}: not started`);
  }
  let output = "";
  const keep = (data: Buffer) => {
    output += data;
  };
  child.stdout.on("data", keep);
  child.stderr.on("data", keep);
  return {
    group,
    signal: (signal: NodeJS.Signals, to: "group" | "script") =>
      process.kill(to === "group" ? -group : group, signal),
    exited: new Promise<number | null>((done) => child.once("exit", done)),
    closed: new Promise<string>((done) => child.once("close", () => done(output))),
  };
};

export const shellFolder = (interpreter: readonly [string, ...string[]] = ["/bin/sh"]) => {
  const folder = mkdtempSync(join(tmpdir(), "bonk-guide-"));
  const bin = join(folder, "bin");
  const calls = join(folder, "calls");
  const [shell, ...applet] = interpreter;
  const groups: number[] = [];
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
      const { status, stdout, stderr } = spawnSync(shell, [...applet, script, ...args], {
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
    start: (script: string, ...args: string[]) => {
      const started = startGroup(shell, [...applet, script, ...args], folder, bin);
      groups.push(started.group);
      return started;
    },
    remove: () => {
      for (const group of groups.filter(isRunning)) {
        process.kill(-group, "SIGKILL");
      }
      rmSync(folder, { recursive: true, force: true });
    },
  };
};
