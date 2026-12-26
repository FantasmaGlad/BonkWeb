import { describe, expect, it } from "vitest";
import { commandNamed } from "../../data/commands";
import { RELEASE_CHECK } from "../../data/releaseCheck";
import { RELEASE_KEY_FINGERPRINT } from "../../data/releaseKey";
import { TERMUX_DEVICES } from "../../data/termux";
import { commandLines, shapeOf, textsOf, unknownFlags } from "../../test/commands";
import { guidesAr } from "./ar";
import { guidesEn } from "./en";
import { guidesEs } from "./es";
import { guidesFr } from "./fr";
import { guidesHi } from "./hi";
import { guidesZh } from "./zh";

const TRANSLATED = Object.entries({
  fr: guidesFr,
  es: guidesEs,
  zh: guidesZh,
  hi: guidesHi,
  ar: guidesAr,
});

const FOREIGN: readonly string[] = [
  RELEASE_CHECK.signature,
  RELEASE_CHECK.provenance,
  TERMUX_DEVICES,
];
const bonkLine = (line: string): string =>
  /^termux-usb .* -e '([^']+)' \S+$/.exec(line)?.[1] ?? line;
const bonkLines = commandLines(guidesEn).flatMap((value) =>
  FOREIGN.includes(value) ? [] : value.split("\n").map(bonkLine),
);

describe("guide", () => {
  it.each(TRANSLATED)(
    "has the sections, blocks and commands of the English one (%s)",
    (_, guides) => {
      expect(shapeOf(guides)).toEqual(shapeOf(guidesEn));
      expect(commandLines(guides).toSorted()).toEqual(commandLines(guidesEn).toSorted());
    },
  );

  it.each(bonkLines)("%s is a published command", (line) => {
    expect(unknownFlags(line)).toEqual([]);
  });

  it("shows every command of another program, as the data gives it", () => {
    expect(commandLines(guidesEn)).toEqual(expect.arrayContaining([...FOREIGN]));
  });

  it("checks a release against the key that signs it", () => {
    expect(RELEASE_CHECK.fingerprint.replaceAll(" ", "")).toBe(RELEASE_KEY_FINGERPRINT);
    for (const guides of [guidesEn, ...TRANSLATED.map(([, translated]) => translated)]) {
      expect(JSON.stringify(guides)).toContain(RELEASE_CHECK.fingerprint);
    }
  });

  it("names the image formats that the write command names", () => {
    const formats = (text: string) =>
      new Set(text.match(/\.(?:img|iso|\w*z2?|zip|zst|vhdx?|qcow2|vmdk)\b/g));
    const source = commandNamed("bonk write")?.args.find(({ flag }) => flag === "[SOURCE]");
    for (const [guides, language] of [
      [guidesEn, "en"],
      [guidesFr, "fr"],
    ] as const) {
      const said = guides
        .flatMap(({ blocks }) => blocks.flatMap(textsOf))
        .find((text) => text.includes(".qcow2"));
      expect(formats(said ?? "")).toEqual(formats(source?.text[language] ?? source?.text.en ?? ""));
      expect(formats(said ?? "").size).toBe(12);
    }
  });

  it("keeps section identifiers unique", () => {
    expect(new Set(guidesEn.map((guide) => guide.id)).size).toBe(guidesEn.length);
  });
});
