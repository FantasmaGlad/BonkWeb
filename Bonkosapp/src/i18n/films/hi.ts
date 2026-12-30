import track from "../../assets/films/write-hi.vtt?url&no-inline";
import { filmEn } from "../../data/films/en";
import type { FilmText } from "../../types/film";

export const filmTextHi: FilmText = {
  film: { ...filmEn, track },
  label: "Bonk से USB ड्राइव लिखना",
  description:
    'कंप्यूटर पर Bonk की विंडो, बिना आवाज़ के। ड्राइव चुनी जाती है, सिस्टम की सूची में `netinst` लिखा जाता है, और "Debian 13.8.0 netinst" चुना जाता है। सारांश मिटाई जाने वाली डिस्क का नाम बताता है, और बटन तीन सेकंड रुकता है। Bonk इमेज लिखता है और उसे दोबारा पढ़ता है, असल से 13 गुना तेज़, "WRITE FINISHED" तक। नीचे के चरण यही बताते हैं, हर एक अपनी तस्वीर के साथ।',
  controls: { play: "चलाएँ", pause: "रोकें", position: "स्थिति", speed: "गति", full: "पूरी स्क्रीन" },
};
