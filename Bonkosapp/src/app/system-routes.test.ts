import { describe, expect, it } from "vitest";
import { hasPage, SYSTEM_PAGES } from "../data/systemPages";
import { systemLink } from "../features/marketplace/lib/systemLink";
import { pathOf, routeOf, viewOf } from "./routes";

describe("address of a system", () => {
  it.each(SYSTEM_PAGES)("$id has its page, in the section of the systems", ({ id }) => {
    expect(pathOf({ view: "system", system: id })).toBe(`/images/${id}/`);
    expect(routeOf(`/images/${id}/`)).toEqual({ view: "system", system: id });
    expect(routeOf(`/images/${id}`)).toEqual({ view: "system", system: id });
    expect(viewOf(`/images/${id}/`)).toBe("marketplace");
  });

  it.each(["haiku", "UBUNTU", "ubuntu/desktop", "constructor", "__proto__", "%75buntu"])(
    "/images/%s/ is no page",
    (id) => {
      expect(hasPage(id)).toBe(false);
      expect(routeOf(`/images/${id}/`)).toEqual({ view: "notFound" });
    },
  );

  it("names each system once", () => {
    for (const key of ["id", "name"] as const) {
      expect(new Set(SYSTEM_PAGES.map((page) => page[key])).size).toBe(SYSTEM_PAGES.length);
    }
  });

  it("is its page when it has one, the list opened on it otherwise", () => {
    expect(systemLink("ubuntu")).toEqual({ to: "/images/ubuntu/", params: {} });
    expect(systemLink("ubuntu", { image: "u26arm" })).toEqual({
      to: "/images/ubuntu/",
      params: { image: "u26arm" },
    });
    expect(systemLink("haiku", { image: "haiku" })).toEqual({
      to: "/images/",
      params: { system: "haiku", image: "haiku" },
    });
  });
});
