import { describe, expect, it } from "vitest";
import { countsErrors } from "./counts.mjs";

const counts = (fields = {}) => ({
  schema_version: 1,
  sampled: ["total", "raw", "repositories", "channels"],
  counted_until: "2026-11-27",
  total: 1764,
  raw: 2413,
  github: { total: 1764, archive: 746 },
  repositories: 0,
  channels: { homebrew: 0, site: 0 },
  ...fields,
});

describe("download counts", () => {
  it.each([
    [counts(), true],
    [counts({ counted_until: null }), true],
    [counts({ schema_version: undefined }), false],
    [counts({ schema_version: 2 }), false],
    [counts({ total: -1 }), false],
    [counts({ total: "1764" }), false],
    [counts({ raw: 1.5 }), false],
    [counts({ github: [1, 2] }), false],
    [counts({ channels: { site: "many" } }), false],
    [counts({ counted_until: "yesterday" }), false],
    [counts({ sampled: ["visitors"] }), false],
    [counts({ message: "<script>" }), false],
    [[], false],
    [null, false],
  ])("accepts only the published shape: %j", (data, valid) => {
    expect(countsErrors(data).length === 0).toBe(valid);
  });
});
