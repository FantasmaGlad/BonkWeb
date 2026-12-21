import { describe, expect, it } from "vitest";
import { commandSpans, parseInline } from "./inline";

describe("parseInline", () => {
  it.each([
    ["plain", [{ kind: "text", text: "plain" }]],
    [
      "run `bonk list` now",
      [
        { kind: "text", text: "run " },
        { kind: "code", text: "bonk list" },
        { kind: "text", text: " now" },
      ],
    ],
    [
      "see [the page](/install/).",
      [
        { kind: "text", text: "see " },
        { kind: "link", text: "the page", href: "/install/" },
        { kind: "text", text: "." },
      ],
    ],
    ["a ` lone tick", [{ kind: "text", text: "a ` lone tick" }]],
  ])("%s", (source, parts) => {
    expect(parseInline(source)).toEqual(parts);
  });
});

describe("commandSpans", () => {
  it("keeps code that starts with bonk", () => {
    expect(commandSpans("`--yes`, `bonk explain E1003` and `bonk explain`")).toEqual([
      "bonk explain E1003",
      "bonk explain",
    ]);
  });
});
