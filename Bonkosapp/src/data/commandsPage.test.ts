import { describe, expect, it } from "vitest";
import { commandsPageErrors } from "./commandsPage";

const page = '<p class="lead">as printed by Bonk 1.2.3: <code>bonk --help</code></p>';

describe("commands page received from the commands job", () => {
  it("accepts index.html alone, printed by the release offered for download", () => {
    expect(commandsPageErrors(["index.html"], page, "1.2.3")).toEqual([]);
  });

  it.each([
    ["another file", ["index.html", "site.css"], page, "1.2.3", "expected index.html alone"],
    ["no file", [], "", "1.2.3", "found nothing"],
    ["another release", ["index.html"], page, "1.2.4", "not printed by Bonk 1.2.4"],
    [
      "a script",
      ["index.html"],
      `${page}<SCRIPT src="/x.js"></SCRIPT>`,
      "1.2.3",
      "contains <script",
    ],
    ["a style", ["index.html"], `${page}<style>p{}</style>`, "1.2.3", "contains <style"],
  ])("refuses %s", (_, files, received, version, error) => {
    expect(commandsPageErrors(files, received, version).join("; ")).toContain(error);
  });
});
