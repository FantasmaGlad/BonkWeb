import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { FIGURES } from "./figure-crops.mjs";

const LOCALES = { en: "en-US", fr: "fr-FR" };
const PNG = "\x89PNG\r\n\x1a\n";

export function pngSize(bytes) {
  if (bytes.toString("latin1", 0, 8) !== PNG) {
    throw new Error("not a PNG");
  }
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

export function measure(path, bytes, expected) {
  const { width, height } = pngSize(bytes);
  if (width !== expected.width || height !== expected.height) {
    throw new Error(
      `${path}: ${width} x ${height}, ${expected.width} x ${expected.height} expected`,
    );
  }
}

const sourceOf = ({ shot }, id, language, theme, { captures, store }) =>
  shot
    ? join(store, LOCALES[language], "images/phoneScreenshots", `${shot}.png`)
    : join(captures, `${id}-${language}-${theme}.png`);

const points = (length, { density }) => Math.round(length / density);

function encoded(name, source, box, capture, times) {
  const width = points(box.width, capture) * times;
  const resize = width === box.width ? [] : ["-resize", String(width), "0"];
  const crop = ["-crop", box.x, box.y, box.width, box.height].map(String);
  const quality = ["-near_lossless", "60", "-z", "9", "-metadata", "none"];
  return {
    file: `${name}.webp`,
    source,
    box,
    capture,
    width,
    args: ["-quiet", ...quality, ...crop, ...resize, source],
  };
}

export function outputsOf(captures, store) {
  return Object.entries(FIGURES).flatMap(([id, figure]) =>
    Object.keys(LOCALES).flatMap((language) =>
      figure.themes.flatMap((theme) => {
        const { capture } = figure;
        const source = sourceOf(figure, id, language, theme, { captures, store });
        const name = `${id}-${language}-${theme}`;
        const wide = figure.wide[language];
        const narrow = figure.narrow?.[language];
        return [
          encoded(`${name}-wide`, source, wide, capture, 1),
          encoded(`${name}-wide-2x`, source, wide, capture, 2),
          ...(narrow ? [encoded(`${name}-narrow`, source, narrow, capture, 2)] : []),
        ];
      }),
    ),
  );
}

export function sizesOf() {
  const inPoints = (box, capture) => ({
    width: points(box.width, capture),
    height: points(box.height, capture),
  });
  const ofLanguage = ({ capture, themes, wide, narrow }, language) => ({
    dark: themes.includes("dark"),
    wide: inPoints(wide[language], capture),
    ...(narrow ? { narrow: inPoints(narrow[language], capture) } : {}),
  });
  return Object.fromEntries(
    Object.entries(FIGURES).map(([id, figure]) => [
      id,
      Object.fromEntries(
        Object.keys(LOCALES).map((language) => [language, ofLanguage(figure, language)]),
      ),
    ]),
  );
}

function write(captures, store) {
  const images = fileURLToPath(new URL("../src/assets/figures/", import.meta.url));
  const sizes = fileURLToPath(new URL("../src/data/figures/sizes.json", import.meta.url));
  const outputs = outputsOf(captures, store);
  for (const { source, capture } of outputs) {
    measure(source, readFileSync(source), capture);
  }
  mkdirSync(images, { recursive: true });
  for (const { file, args } of outputs) {
    execFileSync("cwebp", [...args, "-o", join(images, file)], { stdio: "inherit" });
  }
  const written = new Set(outputs.map(({ file }) => file));
  for (const file of readdirSync(images).filter((name) => !written.has(name))) {
    rmSync(join(images, file));
  }
  writeFileSync(sizes, `${JSON.stringify(sizesOf(), null, 2)}\n`);
  console.log(`${outputs.length} images written`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [captures, store] = process.argv.slice(2);
  if (!captures || !store) {
    console.error("usage: node scripts/figures.mjs <CAPTURES> <STORE-METADATA>");
    process.exit(2);
  }
  write(captures, store);
}
