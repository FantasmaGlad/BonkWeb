import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("leaves the arrival on an anchor to the router, without animation", () => {
  expect(readFileSync("src/styles/base.css", "utf8")).not.toContain("scroll-behavior");
});
