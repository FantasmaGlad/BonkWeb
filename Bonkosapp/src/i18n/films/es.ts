import track from "../../assets/films/write-es.vtt?url&no-inline";
import { filmEn } from "../../data/films/en";
import type { FilmText } from "../../types/film";

export const filmTextEs: FilmText = {
  film: { ...filmEn, track },
  label: "Escribir una unidad USB con Bonk",
  description:
    'La ventana de Bonk en un equipo, sin sonido. Se selecciona la unidad, se escribe `netinst` en la lista de sistemas y se elige "Debian 13.8.0 netinst". El resumen nombra el disco que se borrará, y el botón espera tres segundos. Bonk escribe la imagen y la relee, 13 veces más rápido que en la realidad, hasta "WRITE FINISHED". Los pasos siguientes dicen lo mismo, con una imagen para cada uno.',
  controls: {
    play: "Reproducir",
    pause: "Pausar",
    position: "Posición",
    speed: "Velocidad",
    full: "Pantalla completa",
  },
};
