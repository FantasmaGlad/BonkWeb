import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";

const module = pathToFileURL(resolve("scripts/scratch.mjs")).href;

const run = (end) =>
  spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `import { scratch } from ${JSON.stringify(module)}; console.log(scratch("bonk-scratch-test-")); ${end}`,
    ],
    { encoding: "utf8" },
  );

describe("scratch folder", () => {
  it.each([
    ["", 0],
    ['throw new Error("stop")', 1],
  ])("is gone once the process ends (%s)", (end, status) => {
    const result = run(end);
    const dir = result.stdout.trim();
    expect(result.status, result.stderr).toBe(status);
    expect(dir).toContain("bonk-scratch-test-");
    expect(existsSync(dir)).toBe(false);
  });
});
