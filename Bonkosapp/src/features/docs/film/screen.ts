import { type RefObject, useEffect, useState } from "react";

type AppleVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export const canFillScreen = (): boolean =>
  document.fullscreenEnabled || "webkitEnterFullscreen" in HTMLVideoElement.prototype;

export const useFullScreen = (
  frame: RefObject<HTMLElement | null>,
  video: RefObject<HTMLVideoElement | null>,
) => {
  const [full, setFull] = useState(false);

  useEffect(() => {
    const follow = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", follow);
    return () => document.removeEventListener("fullscreenchange", follow);
  }, [frame]);

  const toggle = () => {
    if (full) {
      document.exitFullscreen();
    } else if (document.fullscreenEnabled) {
      frame.current?.requestFullscreen();
    } else {
      (video.current as AppleVideo | null)?.webkitEnterFullscreen?.();
    }
  };

  return { full, toggle };
};

export type FullScreen = ReturnType<typeof useFullScreen>;
