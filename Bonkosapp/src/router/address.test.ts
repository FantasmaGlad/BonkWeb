import { expect, it } from "vitest";
import { pathOf, routeOf, viewOf } from "../app/routes";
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

it("recognizes the views", () => {
  expect(viewOf("/")).toBe("home");
  expect(viewOf("/images")).toBe("marketplace");
  expect(viewOf("/docs")).toBe("docs");
  expect(viewOf("/docs/")).toBe("docs");
  expect(viewOf("/install/")).toBe("download");
  expect(viewOf("/releases")).toBe("releases");
});

it("reads a processor or a version from the address, and writes it back", () => {
  const processor = routeOf("/install/x86");
  expect(processor).toMatchObject({ view: "processor", processor: { arch: "i686" } });
  expect(pathOf(processor)).toBe("/install/x86/");
  expect(viewOf("/install/riscv/")).toBe("download");
  expect(routeOf("/releases/0.1.12/")).toEqual({ view: "release", version: "0.1.12" });
  expect(pathOf({ view: "release", version: "0.1.12" })).toBe("/releases/0.1.12/");
  expect(viewOf("/releases/0.1.12")).toBe("releases");
});

it("sends an unknown address to the page that says so, in no section", () => {
  for (const path of ["/install/sparc/", "/releases/latest/", "/404.html"]) {
    expect(routeOf(path)).toEqual({ view: "notFound" });
    expect(viewOf(path)).toBeUndefined();
  }
});
