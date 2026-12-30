import { expect, it } from "vitest";
import { isolated } from "./isolate";

const kept = (term: string) => `\u2066${term}\u2069`;

it("isolates the terms whose marks move in right-to-left text", () => {
  expect(isolated("ملف .deb أو .dmg")).toBe(`ملف ${kept(".deb")} أو ${kept(".dmg")}`);
  expect(isolated("أرشيف .zip أو .7z يحتوي")).toBe(`أرشيف ${kept(".zip")} أو ${kept(".7z")} يحتوي`);
  expect(isolated("صورة .qcow2 محوّلة")).toBe(`صورة ${kept(".qcow2")} محوّلة`);
  expect(isolated("عنوان https:// يُرفض")).toBe(`عنوان ${kept("https://")} يُرفض`);
  expect(isolated("على macOS 12+")).toBe(`على ${kept("macOS 12+")}`);
  expect(isolated("القانون 2004-575 في 2028-06-30.")).toBe(
    `القانون ${kept("2004-575")} في ${kept("2028-06-30")}.`,
  );
  expect(isolated("المادة 6(1)(f) من")).toBe(`المادة ${kept("6(1)(f)")} من`);
  expect(isolated('افتح "Other image or options..." الآن')).toBe(
    `افتح ${kept('"Other image or options..."')} الآن`,
  );
});

it("leaves code, links and paths as they are", () => {
  for (const text of [
    "`bonk write x.iso`",
    "[security](https://security.bonk-os.app)",
    "[الدليل](/docs/#burn)",
    "`~/.bashrc`",
    "[الصفحة](https://example.org/2028-06-30/a-1-2)",
    "x86-64",
    "2028-06-30-beta",
  ]) {
    expect(isolated(text)).toBe(text);
  }
});

it("leaves versions and decimal numbers as they are", () => {
  for (const text of ["Bonk 0.1.16", "glibc 2.27", "حجم .5 غيغابايت", "الإصدار 7.16"]) {
    expect(isolated(text)).toBe(text);
  }
});

it("reaches texts in lists, records and functions", () => {
  const text = isolated({ a: ["ملف .deb"], b: (count: number) => `${count} ملف .deb`, c: 1 });
  expect(text.a[0]).toContain(kept(".deb"));
  expect(text.b(3)).toBe(`3 ملف ${kept(".deb")}`);
  expect(text.c).toBe(1);
});

it("never puts a mark in a command to copy", () => {
  const command = { kind: "command", value: 'echo "OK: $1" .iso x' };
  const [kept, text] = isolated([command, { kind: "text", text: "ملف .deb" }]);
  expect(kept).toEqual(command);
  expect(text).not.toEqual({ kind: "text", text: "ملف .deb" });
});

it("never puts a mark in the address of an image", () => {
  const figure = { id: "write-drive", light: { wide: { src: "/assets/a-1-2.webp 780w" } } };
  const kept = isolated({ kind: "figure", figure, alt: "ملف .deb", caption: "ملف .deb" });
  expect(kept.figure).toEqual(figure);
  expect(kept.alt).not.toBe("ملف .deb");
});
