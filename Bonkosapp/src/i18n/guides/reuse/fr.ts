import { REUSE } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, text } from "../blocks";

export const reuseFr: GuidePageText = {
  title: "Rendre une clé USB amorçable aux fichiers | Bonk",
  description:
    "Après une écriture, une clé USB paraît vide, petite ou illisible : pourquoi elle n'est pas abîmée, et la commande qui lui rend toute sa taille pour des fichiers.",
  intro:
    "Après une écriture, l'ordinateur peut montrer la clé vide, plus petite qu'elle n'est, ou illisible. Elle n'est pas abîmée : elle porte un système, que l'ordinateur ne lit pas comme des fichiers. Trois commandes en refont une clé pour des fichiers.",
  parts: [
    {
      id: "why",
      title: "Ce que montre l'ordinateur",
      blocks: [
        rows(
          [
            "Vide ou illisible",
            "La clé porte les partitions d'un programme d'installation, dans des formats que cet ordinateur n'ouvre pas.",
          ],
          [
            "Plus petite qu'elle n'est",
            "Une seule partition du programme d'installation s'affiche, pas le reste de la clé.",
          ],
          [
            "Windows propose de la formater",
            "Refusez tant que la clé doit encore démarrer un PC : le formatage effacerait le programme d'installation.",
          ],
        ),
      ],
    },
    {
      id: "before",
      title: "Avant de commencer",
      blocks: [
        text(
          "Le formatage efface toute la clé, programme d'installation compris. Finissez d'abord l'installation, et copiez ailleurs les fichiers à garder.",
        ),
        text(
          "Les commandes se tapent dans un terminal : PowerShell sous Windows, Terminal sous macOS et la plupart des bureaux Linux. Sous Windows et macOS, la fenêtre s'installe sans la commande `bonk` : le script d'installation de la [page de téléchargement](/install/) l'ajoute.",
        ),
      ],
    },
    {
      id: "format",
      title: "Rendre à la clé toute sa taille",
      blocks: [
        text(
          "Débranchez d'abord les autres clés USB et les disques externes. Branchez la clé et notez son identifiant, dans la première colonne :",
        ),
        REUSE.disks,
        text(
          "Mettez cet identifiant à la place de `<DISK>`. Cette commande dit ce qui serait fait, et n'efface rien :",
        ),
        REUSE.plan,
        text(
          "La réponse ne donne pas le modèle : vérifiez dans la liste de la première commande que cet identifiant a le modèle et la taille de la clé. Effacez-la ensuite et formatez-la. `DATA` est le nom qu'elle portera :",
        ),
        REUSE.format,
      ],
    },
    {
      id: "result",
      title: "Résultat attendu",
      blocks: [
        text(
          "La clé montre toute sa taille sous le nom DATA, et reçoit des fichiers. Bonk a choisi FAT32 jusqu'à 32 Gio et exFAT au-delà.",
        ),
        text(
          "FAT32 ne porte aucun fichier de 4 Gio ou plus. Pour de plus gros fichiers sur une petite clé, ajoutez `--fs exfat` aux deux dernières commandes.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Ce qui peut échouer",
      blocks: [
        rows(
          [
            "`E1003`",
            "Aucun disque n'a cet identifiant : la clé a été débranchée, ou le nom est mal recopié.",
          ],
          [
            "`E2001`",
            "Bonk refuse ce disque, par exemple parce que le système en démarre. Vérifiez l'identifiant.",
          ],
          [
            "`E2003`",
            "Un programme utilise encore la clé. Fermez ses fichiers et ses fenêtres, puis recommencez.",
          ],
          ["`E2004`", "`--yes` manque : Bonk n'a rien effacé et ne pose jamais de question."],
          ["`E4004`", "Le système a refusé l'accès. Relancez la commande et acceptez la demande."],
          [
            "`E7001`",
            "Le formatage a échoué. Essayez un autre port ; si l'erreur revient, la clé est usée.",
          ],
        ),
      ],
    },
  ],
};
