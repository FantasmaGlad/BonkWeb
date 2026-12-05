import { expect, it } from "vitest";
import { viewOf } from "../app/routes";
import { buildHref, patchSearch } from "./address";

it("keeps the address language in links, and only it", () => {
  expect(buildHref("/images/", "")).toBe("/images/");
  expect(buildHref("/images/", "?lang=fr&q=x", { system: "ubuntu" })).toBe(
    "/images/?system=ubuntu&lang=fr",
  );
  expect(buildHref("/install/#commands", "?lang=en")).toBe("/install/?lang=en#commands");
  expect(buildHref("/", "?lang=xx")).toBe("/");
});

it("changes parameters without losing the others", () => {
  expect(patchSearch("?lang=fr&q=x", { q: undefined, system: "ubuntu" })).toBe(
    "?lang=fr&system=ubuntu",
  );
  expect(patchSearch("?q=x", { q: "" })).toBe("");
});

it("recognizes the four views", () => {
  expect(viewOf("/")).toBe("home");
  expect(viewOf("/images")).toBe("marketplace");
  expect(viewOf("/docs")).toBe("docs");
  expect(viewOf("/docs/")).toBe("docs");
  expect(viewOf("/install/")).toBe("download");
});
