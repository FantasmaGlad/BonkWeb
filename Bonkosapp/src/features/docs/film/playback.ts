import { type KeyboardEvent, type RefObject, useRef, useState } from "react";

const STEP_SECONDS = 5;

const STEPS: Record<string, number> = { ArrowLeft: -STEP_SECONDS, ArrowRight: STEP_SECONDS };

const isCut = (error: unknown): boolean =>
  error instanceof DOMException && error.name === "AbortError";

const useStart = (video: RefObject<HTMLVideoElement | null>) => {
  const [failed, setFailed] = useState(false);

  const toggle = async () => {
    if (!video.current?.paused) {
      video.current?.pause();
      return;
    }
    setFailed(false);
    try {
      await video.current.play();
    } catch (error) {
      setFailed(!isCut(error));
    }
  };

  return { failed, toggle };
};

export const usePlayback = (seconds: number) => {
  const video = useRef<HTMLVideoElement>(null);
  const { failed, toggle } = useStart(video);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);

  const seek = (wanted: number) => {
    const next = Math.min(Math.max(wanted, 0), seconds);
    if (video.current) {
      video.current.currentTime = next;
    }
    setTime(next);
  };

  const setSpeed = (next: number) => {
    if (video.current) {
      video.current.playbackRate = next;
    }
    setRate(next);
  };

  const press = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const step = STEPS[event.key];
    if (step !== undefined) {
      event.preventDefault();
      seek((video.current?.currentTime ?? 0) + step);
    } else if (event.key === " " && !(event.target instanceof HTMLButtonElement)) {
      event.preventDefault();
      toggle();
    }
  };

  const events = {
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onTimeUpdate: () => setTime(video.current?.currentTime ?? 0),
  };

  return { video, playing, time, rate, failed, toggle, seek, setSpeed, press, events };
};

export type Playback = ReturnType<typeof usePlayback>;
