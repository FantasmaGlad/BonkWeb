import { expect, it } from "vitest";
import { commandsPage } from "./commands-html.mjs";

it("escapes command names printed by the binary in links, anchors and titles", () => {
  const path = ['x"><script>alert(1)</script>'];
  const page = commandsPage("1.2.3", [{ path, help: "help" }], []);
  expect(page).not.toContain("<script");
  expect(page).toContain('href="#x&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"');
  expect(page).toContain('id="x&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"');
});
