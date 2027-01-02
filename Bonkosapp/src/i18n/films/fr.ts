import track from "../../assets/films/write-fr.vtt?url&no-inline";
import { filmFr } from "../../data/films/fr";
import type { FilmText } from "../../types/film";

export const filmTextFr: FilmText = {
  film: { ...filmFr, track },
  label: "Écrire une clé USB avec Bonk",
  description:
    "La fenêtre de Bonk sur un ordinateur, sans son. La clé est sélectionnée, `netinst` est tapé dans la liste des systèmes, et « Debian 13.8.0 netinst » est choisi. Le récapitulatif nomme le disque à effacer, et le bouton attend trois secondes. Bonk écrit l'image et la relit, 13 fois plus vite qu'en réalité, jusqu'à « ÉCRITURE TERMINÉE ». Les étapes ci-dessous disent la même chose, avec une image pour chacune.",
  controls: {
    play: "Lire",
    pause: "Pause",
    position: "Position",
    speed: "Vitesse",
    full: "Plein écran",
  },
};
