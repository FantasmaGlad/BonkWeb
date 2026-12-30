import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LANGUAGES, localized } from "../../../i18n/language";
import { open, prepareAppTests, violations } from "../../../test/app";
import { GuideFilm } from "./GuideFilm";

prepareAppTests();
afterEach(cleanup);

const VIDEO = {
  sources: [
    { src: "/first-drive.webm", type: "video/webm" },
    { src: "/first-drive.mp4", type: "video/mp4" },
  ],
  poster: "/first-drive.webp",
  width: 1280,
  height: 720,
  label: "The whole path",
};

describe("video of a guide", () => {
  it("is drawn at its size, and loads nothing but its poster before a press", async () => {
    const { container } = render(<GuideFilm video={VIDEO} />);
    const video = screen.getByLabelText("The whole path") as HTMLVideoElement;
    expect([video.getAttribute("width"), video.getAttribute("height")]).toEqual(["1280", "720"]);
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.controls).toBe(true);
    expect(video.autoplay).toBe(false);
    expect([...video.querySelectorAll("source")].map(({ type }) => type)).toEqual([
      "video/webm",
      "video/mp4",
    ]);
    expect(await violations(container)).toEqual([]);
  });

  it.each(LANGUAGES)("leaves no gap on a page without one ($code)", ({ code }) => {
    const { container } = open(localized("/docs/write-usb/", code));
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".lead")?.nextElementSibling?.querySelector("nav")).toBeTruthy();
  });
});
