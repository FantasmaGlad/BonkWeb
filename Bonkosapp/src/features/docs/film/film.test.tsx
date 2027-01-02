import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GUIDE_PAGES } from "../../../data/guidePages";
import { LANGUAGES, type Language, localized } from "../../../i18n/language";
import { mount } from "../../../prerender";
import { DICTIONARIES, open, prepareAppTests, violations } from "../../../test/app";
import { loadFilm } from "./loadFilm";

prepareAppTests();

const play = vi.fn(async function (this: HTMLVideoElement) {
  Object.defineProperty(this, "paused", { value: false, configurable: true });
  fireEvent.play(this);
});
const pause = vi.fn(function (this: HTMLVideoElement) {
  Object.defineProperty(this, "paused", { value: true, configurable: true });
  fireEvent.pause(this);
});
const fill = vi.fn(async function (this: HTMLElement) {
  Object.defineProperty(document, "fullscreenElement", { value: this, configurable: true });
  fireEvent(document, new Event("fullscreenchange"));
});
const leave = vi.fn(async () => {
  Object.defineProperty(document, "fullscreenElement", { value: null, configurable: true });
  fireEvent(document, new Event("fullscreenchange"));
});

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  HTMLElement.prototype.requestFullscreen = fill;
  document.exitFullscreen = leave;
  Object.defineProperty(document, "fullscreenEnabled", { value: true, configurable: true });
});
afterEach(() => vi.restoreAllMocks());

const filmIn = async (code: Language = "en") => {
  const { container } = open(localized("/docs/write-usb/", code));
  const { text } = await loadFilm(code);
  const player = within(screen.getByRole("region", { name: text.label }));
  const video = container.querySelector("video") as HTMLVideoElement;
  const button = (name: string) => player.getByRole("button", { name });
  const position = player.getByRole("slider", { name: text.controls.position });
  return { container, text, player, video, button, position: position as HTMLInputElement };
};

describe("film of a guide", () => {
  it.each(LANGUAGES)(
    "comes first, at its size, and waits for a press ($code)",
    async ({ code, tag }) => {
      const { container, text, video } = await filmIn(code);
      expect(container.querySelector(".lead")?.nextElementSibling?.contains(video)).toBe(true);
      expect([video.width, video.height]).toEqual([text.film.width, text.film.height]);
      expect(video.autoplay).toBe(false);
      expect(video.preload).toBe("metadata");
      expect(video.getAttribute("poster")).toBe(text.film.poster);
      expect(video.getAttribute("src")).toBe(text.film.video);
      const track = video.querySelector("track");
      expect([track?.kind, track?.default, track?.srclang]).toEqual(["captions", true, tag]);
      const said = document.getElementById(video.getAttribute("aria-describedby") ?? "");
      expect(said?.tagName).toBe("FIGCAPTION");
      expect(said?.textContent).toBe(text.description.replaceAll("`", ""));
      expect(play).not.toHaveBeenCalled();
      expect(await violations(container)).toEqual([]);
    },
  );

  it.each(GUIDE_PAGES.filter((guide) => guide !== "write-usb"))("is not on %s", (guide) => {
    const { container } = open(localized(`/docs/${guide}/`, "en"));
    expect(container.querySelector("video")).toBeNull();
  });

  it("keeps the controls of the browser until its own can answer", async () => {
    history.replaceState(null, "", "/docs/write-usb/");
    const container = document.createElement("div");
    document.body.append(container);
    const root = await act(async () => mount(container, null, DICTIONARIES.en));
    expect(container.querySelector("video")?.controls).toBe(true);
    expect(container.querySelector("video")?.preload).toBe("none");
    expect(container.querySelector("input[type=range]")?.parentElement?.className).toMatch(
      /waiting/,
    );
    act(() => root.unmount());
    container.remove();
    const { video, position } = await filmIn();
    expect(video.controls).toBe(false);
    expect(position.parentElement?.className).not.toMatch(/waiting/);
  });
});

describe("controls of the film", () => {
  it("play and pause, by the button or by the space bar on the position", async () => {
    const { button, position } = await filmIn();
    await act(async () => fireEvent.click(button("Play")));
    expect(play).toHaveBeenCalledTimes(1);
    fireEvent.click(button("Pause"));
    expect(button("Play")).toBeTruthy();
    await act(async () => fireEvent.keyDown(position, { key: " " }));
    expect(button("Pause")).toBeTruthy();
  });

  it("leave the space bar to the button that has the focus", async () => {
    const { button } = await filmIn();
    expect(fireEvent.keyDown(button("Play"), { key: " " })).toBe(true);
    expect(play).not.toHaveBeenCalled();
  });

  it("move by five seconds with the arrows, inside the film, from any control", async () => {
    const { button, position, text, video } = await filmIn();
    fireEvent.keyDown(position, { key: "ArrowRight" });
    fireEvent.keyDown(button("Play"), { key: "ArrowRight" });
    expect(video.currentTime).toBe(10);
    expect(position.getAttribute("aria-valuetext")).toBe("0:10 / 0:41");
    fireEvent.keyDown(position, { key: "ArrowLeft" });
    expect(video.currentTime).toBe(5);
    fireEvent.keyDown(position, { key: "ArrowLeft" });
    fireEvent.keyDown(position, { key: "ArrowLeft" });
    expect(video.currentTime).toBe(0);
    fireEvent.change(position, { target: { value: "39" } });
    expect(video.currentTime).toBe(39);
    fireEvent.keyDown(position, { key: "ArrowRight" });
    expect(video.currentTime).toBe(text.film.seconds);
  });

  it.each(["altKey", "ctrlKey", "metaKey"])(
    "leave the keys pressed with %s to the browser",
    async (modifier) => {
      const { position, video } = await filmIn();
      video.currentTime = 12;
      for (const key of ["ArrowLeft", "ArrowRight", " "]) {
        expect(fireEvent.keyDown(position, { key, [modifier]: true }), key).toBe(true);
      }
      expect(video.currentTime).toBe(12);
      expect(play).not.toHaveBeenCalled();
    },
  );

  it("follow the film, and leave the other keys to the page", async () => {
    const { position, video } = await filmIn();
    video.currentTime = 12;
    fireEvent.timeUpdate(video);
    expect(position.value).toBe("12");
    expect(fireEvent.keyDown(position, { key: "Tab" })).toBe(true);
  });

  it.each(LANGUAGES)(
    "give three speeds and a bar that runs with the time ($code)",
    async ({ code }) => {
      const { player, position, text, video } = await filmIn(code);
      const speeds = within(player.getByRole("group", { name: text.controls.speed }));
      const names = speeds.getAllByRole("button").map((speed) => speed.textContent);
      expect(names).toEqual(
        code === "fr" || code === "es" ? ["1×", "1,5×", "2×"] : ["1×", "1.5×", "2×"],
      );
      fireEvent.click(speeds.getByRole("button", { name: "2×" }));
      expect(video.playbackRate).toBe(2);
      expect(speeds.getByRole("button", { pressed: true }).textContent).toBe("2×");
      expect(position.dir).toBe("ltr");
      expect(speeds.getAllByRole("button").map((speed) => speed.dir)).toEqual([
        "ltr",
        "ltr",
        "ltr",
      ]);
    },
  );

  it("fill the screen with the film and its controls, and come back", async () => {
    const { button, video } = await filmIn();
    fireEvent.click(button("Full screen"));
    expect(fill.mock.contexts[0]).toBe(video.parentElement);
    expect(button("Full screen").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button("Full screen"));
    expect(leave).toHaveBeenCalled();
    expect(button("Full screen").getAttribute("aria-pressed")).toBe("false");
    fireEvent.keyDown(button("Play"), { key: "Escape" });
    expect(leave).toHaveBeenCalledTimes(1);
    fireEvent.click(button("Full screen"));
    fireEvent.keyDown(button("Play"), { key: "Escape" });
    expect(leave).toHaveBeenCalledTimes(2);
  });

  it("use the full screen of the video on a phone that has no other", async () => {
    Object.defineProperty(document, "fullscreenEnabled", { value: false, configurable: true });
    const enter = vi.fn();
    Object.assign(HTMLVideoElement.prototype, { webkitEnterFullscreen: enter });
    const { button } = await filmIn();
    fireEvent.click(button("Full screen"));
    expect(enter).toHaveBeenCalled();
    Reflect.deleteProperty(HTMLVideoElement.prototype, "webkitEnterFullscreen");
  });

  it("offer no full screen where there is none", async () => {
    Object.defineProperty(document, "fullscreenEnabled", { value: false, configurable: true });
    const { player } = await filmIn();
    expect(player.queryByRole("button", { name: "Full screen" })).toBeNull();
  });

  it("say so when the film cannot be read, not when a pause cuts its start", async () => {
    const { button } = await filmIn();
    play.mockRejectedValueOnce(new DOMException("paused", "AbortError"));
    await act(async () => fireEvent.click(button("Play")));
    expect(screen.queryByRole("alert")).toBeNull();
    play.mockRejectedValueOnce(new DOMException("offline", "NotSupportedError"));
    await act(async () => fireEvent.click(button("Play")));
    expect(screen.getByRole("alert").textContent).toBe(DICTIONARIES.en.common.loadFailed);
    await act(async () => fireEvent.click(button("Play")));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
