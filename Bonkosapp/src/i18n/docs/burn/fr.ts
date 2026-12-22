import { TERMUX_BURN, TERMUX_DEVICES } from "../../../data/termux";
import type { Guide } from "../../../types/guide";

export const burnFr: Guide = {
  id: "burn",
  title: "Graver un CD, un DVD ou un BD",
  summary: "Sous Linux, et sous Android avec un graveur USB.",
  blocks: [
    {
      kind: "text",
      text: "Bonk grave une image sur un disque, puis relit le disque et le compare à l'image. Linux le fait dans la fenêtre et en ligne de commande, Android dans l'application Bonk et dans Termux. Une gravure interrompue rend inutilisable un disque à écriture unique.",
    },
    {
      kind: "steps",
      items: [
        "Insérez le disque et ouvrez Bonk. La fenêtre liste les graveurs après les disques, chacun avec le disque qu'il contient ; l'application liste le graveur USB dès qu'Android lui en donne l'accès.",
        "Sélectionnez le graveur, puis choisissez un système dans le menu du catalogue, qui garde les images qui tiennent sur le disque. Pour un fichier de cet appareil, ouvrez plutôt « Autre image ou options... » ; une adresse https:// est refusée.",
        "Lisez le récapitulatif et l'avertissement. Le bouton « Graver ce disque » devient actif trois secondes après le choix de l'image.",
        "Bonk grave le disque, puis le relit.",
      ],
    },
    {
      kind: "text",
      text: "En ligne de commande, `bonk list` affiche les lecteurs optiques après les disques, avec la nature, l'état et le nom de volume du disque que chacun contient. Notez l'identifiant stable du vôtre, écrit `<DRIVE>` ci-dessous. `--image` télécharge une image du catalogue, la contrôle, puis la grave :",
    },
    { kind: "command", value: "bonk burn <DRIVE> --image <ID> --yes" },
    {
      kind: "text",
      text: "Un fichier convient aussi, comparé à son empreinte publiée avant la gravure :",
    },
    { kind: "command", value: "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes" },
    {
      kind: "text",
      text: "Sans `--yes`, Bonk ne grave rien. `--dry-run` contrôle le graveur, le disque et l'image, sans écrire.",
    },
    {
      kind: "text",
      text: "`--erase` efface un CD-RW ou un DVD-RW qui contient des données, puis le grave. Les DVD+RW, DVD-RAM, BD-RE et DVD-RW en réécriture restreinte sont réécrits sans cette option.",
    },
    {
      kind: "text",
      text: "`--test` fait toute la gravure laser éteint et n'écrit rien. Il prend un CD-R, un CD-RW ou un DVD-R vierge, pour une seule copie et sans `--erase`.",
    },
    {
      kind: "text",
      text: "`--speed 4` demande 4x au graveur ; sans cette option, le graveur choisit. `--copies 3` grave trois disques : après chacun, le tiroir s'ouvre et Bonk attend le disque vierge suivant. `--no-verify` saute la relecture.",
    },
    {
      kind: "text",
      text: "La fenêtre et l'application montrent la case d'effacement dans le panneau de gravure, et les autres options sous « Autre image ou options... ».",
    },
    {
      kind: "text",
      text: "Dans Termux, `termux-usb` donne le chemin du graveur, puis lance Bonk avec l'accès à ce graveur :",
    },
    { kind: "command", value: TERMUX_DEVICES },
    { kind: "command", value: TERMUX_BURN },
    {
      kind: "text",
      text: "Termux ne garde pas le téléphone éveillé : lancez `termux-wake-lock` avant la gravure et `termux-wake-unlock` après.",
    },
    {
      kind: "text",
      text: "Refusés avant toute écriture : un graveur sans disque, un disque pressé ou d'un type que Bonk ne grave pas, un disque déjà écrit, un disque réinscriptible qui contient des données sans `--erase` (E2006), et une image plus grande que le disque (E3003). Une image du catalogue qui n'est pas une image de disque est refusée aussi ; `--anyway` grave ses octets comme un fichier, et le disque peut ne pas démarrer.",
    },
  ],
};
