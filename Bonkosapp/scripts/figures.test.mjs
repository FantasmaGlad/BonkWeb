import { describe, expect, it } from "vitest";
import { FIGURES } from "./figure-crops.mjs";
import { measure, outputsOf, pngSize, sizesOf } from "./figures.mjs";

const outputs = outputsOf("shots", "store");
const named = (name) => outputs.find(({ file }) => file === `${name}.webp`);

describe("images of the guides", () => {
  it("come from one capture for each language and theme", () => {
    expect(named("write-drive-fr-dark-wide").source).toBe("shots/write-drive-fr-dark.png");
    expect(named("android-result-fr-light-wide").source).toBe(
      "store/fr-FR/images/phoneScreenshots/3_result.png",
    );
    expect(new Set(outputs.map(({ file }) => file)).size).toBe(outputs.length);
  });

  it("have a dense version twice as wide as the plain one", () => {
    const plain = named("write-drive-en-light-wide");
    const dense = named("write-drive-en-light-wide-2x");
    expect(plain.width).toBe(1200);
    expect(dense.width).toBe(2400);
    expect(dense.args.join(" ")).toContain("-crop 0 0 2400 880");
    expect(dense.args).not.toContain("-resize");
    expect(plain.args.join(" ")).toContain("-resize 1200 0");
  });

  it("stay inside the capture and leave out the line that names the drive", () => {
    for (const { box, capture } of outputs) {
      expect(box.x + box.width).toBeLessThanOrEqual(capture.width);
      expect(box.y + box.height).toBeLessThanOrEqual(capture.footer);
    }
  });

  it.each([
    ["write-progress", { filled: 1547, bottom: 420 }],
    ["write-verify", { filled: 1991, bottom: 420 }],
    ["write-drive", { filled: 1255, bottom: 372 }],
  ])("show on a phone what the text of %s names", (id, { filled, bottom }) => {
    for (const language of ["en", "fr"]) {
      const { box } = named(`${id}-${language}-light-narrow`);
      expect(box.x + box.width).toBeGreaterThan(filled);
      expect(box.y + box.height).toBeGreaterThan(bottom);
    }
  });

  it("give their size in points", () => {
    const sizes = sizesOf();
    expect(Object.keys(sizes)).toEqual(Object.keys(FIGURES));
    expect(sizes["write-drive"].en.wide).toEqual({ width: 1200, height: 440 });
    expect(sizes["android-write"].fr.wide.width).toBe(360);
    expect(sizes["android-write"].fr.dark).toBe(false);
  });

  it("refuse a capture of another size", () => {
    const header = Buffer.alloc(24);
    header.write("\x89PNG\r\n\x1a\n", 0, "latin1");
    header.writeUInt32BE(1200, 16);
    header.writeUInt32BE(800, 20);
    expect(pngSize(header)).toEqual({ width: 1200, height: 800 });
    expect(() => measure("a.png", header, { width: 2400, height: 1600 })).toThrow(
      "a.png: 1200 x 800, 2400 x 1600 expected",
    );
    expect(() => pngSize(Buffer.from("GIF89a"))).toThrow("not a PNG");
  });
});
