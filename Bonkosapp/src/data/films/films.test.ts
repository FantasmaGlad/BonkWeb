import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadFilm } from "../../features/docs/film/loadFilm";
import { LANGUAGES, type Language } from "../../i18n/language";
import { mp4Facts } from "../../test/mp4";
import { fixedParts, numbers } from "../../test/translation";
import { webpSize } from "../../test/webp";

const FOLDER = "src/assets/films";
const FILM_LIMIT = 3_000_000;
const POSTER_LIMIT = 25_000;
const CUE = /^(\d\d):(\d\d\.\d{3}) --> (\d\d):(\d\d\.\d{3})\n(.+)$/;

const files = readdirSync(FOLDER);
const shownTo = (code: Language) => (code === "fr" ? "fr" : "en");
const nameOf = (url: string): string =>
  url.slice(url.lastIndexOf("/") + 1).replace("?no-inline", "");

const cuesOf = (code: Language) => {
  const [header, ...cues] = readFileSync(`${FOLDER}/write-${code}.vtt`, "utf8")
    .trimEnd()
    .split("\n\n");
  expect(header).toBe("WEBVTT");
  return cues.map((cue) => {
    const [, fromMinute, from, toMinute, to, said = ""] = CUE.exec(cue) ?? [];
    return {
      from: Number(fromMinute) * 60 + Number(from),
      to: Number(toMinute) * 60 + Number(to),
      said,
    };
  });
};

const textIn = async (code: Language) => (await loadFilm(code)).text;

describe.each(LANGUAGES)("film of the first drive ($code)", ({ code }) => {
  it("shows the window in French to French readers, in English to the others", async () => {
    const { film } = await textIn(code);
    expect(film.language).toBe(shownTo(code));
    expect([film.video, film.poster, film.track].map(nameOf)).toEqual([
      `write-${film.language}.mp4`,
      `write-${film.language}.webp`,
      `write-${code}.vtt`,
    ]);
  });

  it("captions each step in one sentence, without a gap", async () => {
    const { film } = await textIn(code);
    const cues = cuesOf(code);
    expect(cues.length).toBe(7);
    expect(cues.map(({ from }) => from)).toEqual([0, ...cues.slice(0, -1).map(({ to }) => to)]);
    expect(cues.at(-1)?.to).toBeCloseTo(film.seconds, 0);
    expect(cues.map(({ from, to }) => [from, to])).toEqual(
      cuesOf(shownTo(code)).map(({ from, to }) => [from, to]),
    );
    for (const { said } of cues) {
      expect(said).toMatch(/[.。।]$/);
      expect(said).not.toMatch(/[.。।] ?\p{L}/u);
      expect(said.length).toBeLessThanOrEqual(70);
    }
  });

  it("keeps the numbers and the search in its captions and its description", async () => {
    const source = cuesOf("en");
    cuesOf(code).forEach(({ said }, index) => {
      expect(numbers(said)).toEqual(numbers(source[index]?.said ?? ""));
      expect(said.includes("netinst")).toBe(index === 1);
    });
    const { description } = await textIn(code);
    const { text } = await loadFilm("en");
    expect(numbers(description)).toEqual(numbers(text.description));
    expect(fixedParts(description)).toEqual(fixedParts(text.description));
  });
});

describe("files of the film", () => {
  it("each serve a language, and no other is kept", async () => {
    const used = await Promise.all(
      LANGUAGES.map(async ({ code }) => {
        const { film } = await textIn(code);
        return [film.video, film.poster, film.track].map(nameOf);
      }),
    );
    expect(new Set(used.flat())).toEqual(new Set(files));
  });

  it.each(["en", "fr"] as const)(
    "have the size and the length they are given (%s)",
    async (code) => {
      const { film } = await textIn(code);
      const { width, height, seconds } = film;
      const bytes = readFileSync(`${FOLDER}/${nameOf(film.video)}`);
      expect(bytes.length).toBeLessThanOrEqual(FILM_LIMIT);
      expect(mp4Facts(bytes)).toEqual({
        width,
        height,
        seconds: expect.closeTo(seconds, 1),
        tracks: 1,
        startsAtOnce: true,
      });
      const poster = readFileSync(`${FOLDER}/${nameOf(film.poster)}`);
      expect(poster.length).toBeLessThanOrEqual(POSTER_LIMIT);
      expect(webpSize(poster)).toEqual({ width: width / 2, height: height / 2 });
    },
  );

  it("warn word for word, in English and in French", () => {
    const warned = (code: Language) => [2, 5, 6].map((index) => cuesOf(code)[index]?.said);
    expect(warned("en")).toEqual([
      "Read the summary: this whole disk will be erased.",
      "Bonk reads back everything it wrote: do not unplug the drive.",
      "The write is finished: close the message and unplug the drive.",
    ]);
    expect(warned("fr")).toEqual([
      "Lisez le récapitulatif : tout ce disque sera effacé.",
      "Bonk relit tout ce qu'il a écrit : ne débranchez pas la clé.",
      "L'écriture est terminée : fermez le message et débranchez la clé.",
    ]);
  });
});
