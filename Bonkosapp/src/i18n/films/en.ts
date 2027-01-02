import track from "../../assets/films/write-en.vtt?url&no-inline";
import { filmEn } from "../../data/films/en";
import type { FilmText } from "../../types/film";

export const filmTextEn: FilmText = {
  film: { ...filmEn, track },
  label: "Write a USB drive with Bonk",
  description:
    'The window of Bonk on a computer, without sound. The drive is selected, `netinst` is typed in the list of systems, and "Debian 13.8.0 netinst" is chosen. The summary names the disk to erase, and the button waits three seconds. Bonk writes the image and reads it back, 13 times faster than in reality, up to "WRITE FINISHED". The steps below say the same, with a picture for each.',
  controls: {
    play: "Play",
    pause: "Pause",
    position: "Position",
    speed: "Speed",
    full: "Full screen",
  },
};
