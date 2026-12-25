import { expect, it } from "vitest";
import { LANGUAGES, localized, said, splitPath } from "./language";

it("reads the language from the address only, English at the root", () => {
  expect(splitPath("/")).toEqual({ language: "en", path: "/" });
  expect(splitPath("/install/")).toEqual({ language: "en", path: "/install/" });
  expect(splitPath("/fr/")).toEqual({ language: "fr", path: "/" });
  expect(splitPath("/ar")).toEqual({ language: "ar", path: "/" });
  expect(splitPath("/zh/install/x86/")).toEqual({ language: "zh", path: "/install/x86/" });
  for (const path of ["/en/", "/de/", "/french/", "/images/fr/"]) {
    expect(splitPath(path)).toEqual({ language: "en", path });
  }
});

it("writes back the address it reads, in every language", () => {
  for (const { code } of LANGUAGES) {
    for (const path of ["/", "/install/x86/"]) {
      expect(splitPath(localized(path, code))).toEqual({ language: code, path });
    }
  }
});

it("falls back to English where a text has no translation", () => {
  expect(said({ en: "Yes", fr: "Oui" }, "fr")).toBe("Oui");
  expect(said({ en: "Yes", fr: "Oui" }, "hi")).toBe("Yes");
});
