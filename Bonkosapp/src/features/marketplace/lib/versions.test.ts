import { expect, it } from "vitest";
import { fileOf } from "./versions";

it.each([
  ["https://example.org/iso/debian%20live.iso", "debian live.iso"],
  ["https://example.org/iso/100%.iso", "100%.iso"],
  ["https://example.org/iso/%E0%A4.iso?a=1", "%E0%A4.iso"],
  ["https://example.org/iso/", undefined],
])("names the file of %s", (url, file) => {
  expect(fileOf(url)).toBe(file);
});
