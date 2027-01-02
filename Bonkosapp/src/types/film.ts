export type FilmFiles = {
  video: string;
  poster: string;
  width: number;
  height: number;
  seconds: number;
  published: string;
  language: string;
};

export type FilmLabels = {
  play: string;
  pause: string;
  position: string;
  speed: string;
  full: string;
};

export type FilmText = {
  film: FilmFiles & { track: string };
  label: string;
  description: string;
  controls: FilmLabels;
};
