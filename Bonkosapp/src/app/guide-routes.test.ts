import { describe, expect, it } from "vitest";
import { GUIDE_PAGES, isGuidePage } from "../data/guidePages";
import { guidePath, pathOf, routeOf, viewOf } from "./routes";

describe("address of a guide", () => {
  it.each(GUIDE_PAGES)("%s has its page, in the section of the guide", (guide) => {
    expect(guidePath(guide)).toBe(`/docs/${guide}/`);
    expect(pathOf({ view: "guide", guide })).toBe(guidePath(guide));
    expect(routeOf(`/docs/${guide}/`)).toEqual({ view: "guide", guide });
    expect(routeOf(`/docs/${guide}`)).toEqual({ view: "guide", guide });
    expect(viewOf(guidePath(guide))).toBe("docs");
  });

  it.each(["vault", "VERIFY-ISO", "verify-iso/more", "constructor", "__proto__"])(
    "/docs/%s/ is no page",
    (id) => {
      expect(isGuidePage(id)).toBe(false);
      expect(routeOf(`/docs/${id}/`)).toEqual({ view: "notFound" });
    },
  );

  it("names the seven guides once, the one for a first drive before the others", () => {
    expect(new Set(GUIDE_PAGES).size).toBe(7);
    expect(GUIDE_PAGES[0]).toBe("write-usb");
  });
});
