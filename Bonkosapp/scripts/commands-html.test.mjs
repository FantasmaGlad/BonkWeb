import { expect, it } from "vitest";
import { commandsPage } from "./commands-html.mjs";

const REFRESH = '<meta http-equiv="refresh" content="0;url=https://example.invalid/">';
const IMAGE = '<img src="x" onerror="alert(1)">';

const page = commandsPage({
  version: "1.2.3",
  commands: [
    { path: [], help: REFRESH },
    { path: ['x"><script>alert(1)</script>'], help: "help" },
  ],
  errors: [{ code: "E1001", exit_code: 2, title: IMAGE, causes: [REFRESH], remedy: IMAGE }],
});

it("renders text printed by the binary inert", () => {
  expect(page).not.toContain("<meta http-equiv");
  expect(page).not.toContain("<img");
  expect(page).not.toContain("<script");
  expect(page).toContain("&lt;meta http-equiv=&quot;refresh&quot;");
  expect(page).toContain("&lt;img src=&quot;x&quot; onerror=&quot;alert(1)&quot;&gt;");
});

it("escapes command names in links and anchors", () => {
  expect(page).toContain('href="#x&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"');
  expect(page).toContain('id="x&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"');
});
