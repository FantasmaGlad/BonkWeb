import { figureFr } from "../../../data/figures/fr";
import { RETAIL_PAGE, REVOCATION_PAGE, WINDOWS } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const windowsFr: GuidePageText = {
  title: "Créer une clé USB Windows 11 sous Linux ou sur Mac | Bonk",
  description:
    "Faire d'une ISO de Windows 11, LTSC ou Server une clé d'installation depuis Linux ou macOS : MBR ou GPT, Secure Boot, install.wim de plus de 4 Gio, script.",
  intro:
    "Bonk extrait l'ISO de Windows sur une clé USB qui démarre le programme d'installation, depuis Linux ou macOS comme depuis Windows. Copier les octets de cette ISO ne suffit pas : Microsoft la fait pour le DVD, et une telle clé ne démarre pas.",
  parts: [
    {
      id: "need",
      title: "Ce qu'il faut",
      blocks: [
        text(
          "Bonk, depuis la [page de téléchargement](/install/). Sous macOS, la fenêtre est dans le .dmg, et la ligne de commande vient de Homebrew ou du script d'installation.",
        ),
        text(
          "Une clé plus grande que l'ISO : 16 Go quand l'ISO dépasse 8 Go, comme certaines récentes. L'écriture l'efface en entier.",
        ),
        text("Une ISO de Windows, du commerce ou d'évaluation."),
      ],
    },
    {
      id: "iso",
      title: "Quelle ISO prendre",
      blocks: [
        rows(
          [
            "Commerce",
            `L'ISO de Windows 11 de la [page de Microsoft](${RETAIL_PAGE}), pour les processeurs x64. Elle porte plusieurs éditions, et la clé de produit en choisit une. La même page donne son SHA-256 par langue.`,
          ],
          [
            "Évaluation",
            "Windows 11 Entreprise et LTSC pour 90 jours, Windows Server pour 180 jours. Le catalogue porte leurs liens : Bonk les télécharge lui-même.",
          ],
        ),
        text(
          "La [page de Windows](/images/windows/) liste les images du catalogue avec leur SHA-256.",
        ),
      ],
    },
    {
      id: "window",
      title: "Écrire la clé avec la fenêtre",
      blocks: [
        steps(
          "Branchez la clé et ouvrez Bonk. Sous macOS, autorisez l'accès aux volumes amovibles quand le système le demande.",
          "Sélectionnez la clé. Pour une évaluation, choisissez Windows dans le menu du catalogue. Pour une ISO du commerce, ouvrez « Autre image ou options... », choisissez le fichier et collez son SHA-256.",
        ),
        figure(
          figureFr("windows-system"),
          "La liste des systèmes ouverte sur la recherche windows : des évaluations de Windows Server et de Windows 11 LTSC, chacune avec sa durée.",
          "Pour une évaluation : tapez `windows`, puis choisissez la ligne de l'édition.",
        ),
        figure(
          figureFr("windows-file"),
          "Les options ouvertes : le champ du chemin de l'ISO, celui de son SHA-256, et la case de la clé Windows, cochée, pour une table MBR.",
          "Pour une ISO du commerce : « Choisir l'image... » ouvre le fichier, et son SHA-256 va dans le second champ.",
        ),
        stepsFrom(
          3,
          "Gardez cochée la case « Clé Windows : table MBR », sauf si le PC qui recevra Windows demande GPT.",
          "Choisissez « Écrire et effacer ce disque », puis acceptez l'autorisation que demande le système.",
        ),
      ],
    },
    {
      id: "command-line",
      title: "L'écrire en ligne de commande",
      blocks: [
        text("Notez l'identifiant de la clé, puis écrivez l'ISO avec son empreinte publiée :"),
        WINDOWS.disks,
        WINDOWS.write,
        text("Pour une évaluation, prenez son identifiant dans le catalogue :"),
        WINDOWS.evaluations,
        WINDOWS.image,
        text(
          "Bonk reconnaît une ISO de Windows à son contenu et l'extrait sans option. `--mode extract` l'exige : toute autre image est alors refusée.",
        ),
      ],
    },
    {
      id: "table",
      title: "MBR ou GPT",
      blocks: [
        rows(
          [
            "MBR",
            "Le choix par défaut. La clé démarre en UEFI et en BIOS, jusqu'à 2 Tio. Une image ARM64 démarre en UEFI seulement.",
          ],
          [
            "GPT",
            "La clé démarre en UEFI seulement. Décochez la case dans la fenêtre, ou donnez `--table gpt`.",
          ],
        ),
        text(
          "Ce choix porte sur la clé d'installation. La table du disque interne est décidée par le programme d'installation de Windows.",
        ),
      ],
    },
    {
      id: "large-file",
      title: "Un install.wim de plus de 4 Gio",
      blocks: [
        text(
          "Bonk formate la clé en FAT32, qui ne porte aucun fichier de 4 Gio ou plus. Un `install.wim` plus grand est découpé en `install.swm`, `install2.swm` et ainsi de suite, un format que lit le programme d'installation de Windows. Les données sont copiées sans nouvelle compression, et chaque fichier est relu.",
        ),
        text(
          "Un `install.esd` solide de 4 Gio ou plus ne se découpe pas ainsi : l'ISO est refusée par E3002. L'ISO de Microsoft pour le même Windows l'évite.",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot",
      blocks: [
        text(
          "Secure Boot peut rester activé : le chargeur de démarrage de l'ISO est copié tel quel, avec la signature de Microsoft. Bonk nomme son certificat à la fin de l'écriture, et dans le champ `secure_boot` du résultat JSON.",
        ),
        text(
          `Trois cas mènent à un refus par l'ordinateur. Un chargeur signé par Microsoft Windows Production PCA 2011 ne démarre pas sur un PC qui a révoqué ce certificat. Un chargeur signé par Windows UEFI CA 2023 ne démarre pas sur un PC dont le micrologiciel ne connaît pas ce certificat. Un chargeur plus ancien que la version minimale inscrite dans le micrologiciel (SVN) ne démarre pas non plus, même signé par Windows UEFI CA 2023 : voir la [page de Microsoft](${REVOCATION_PAGE}). Dans les deux premiers cas, prenez une ISO dont le chargeur porte l'autre certificat, ou désactivez Secure Boot le temps de l'installation ; dans le troisième, prenez une ISO plus récente.`,
        ),
        text(
          "Sur un PC où BitLocker chiffre Windows, suspendez BitLocker avant de désactiver Secure Boot, et gardez la clé de récupération à portée de main : Windows peut la demander après un changement de Secure Boot.",
        ),
      ],
    },
    {
      id: "result",
      title: "Résultat attendu",
      blocks: [
        text(
          "Bonk donne la taille écrite, dit que chaque fichier a été relu et vérifié, et nomme les micrologiciels où la clé démarre. Démarré depuis la clé, l'ordinateur affiche le programme d'installation de Windows.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Ce qui peut échouer",
      blocks: [
        rows(
          [
            "`E3005`",
            "L'empreinte diffère de celle qui a été donnée : rien n'a été écrit. Microsoft donne une empreinte par langue.",
          ],
          [
            "`E3006`",
            "Avec `--mode extract`, le fichier n'est pas une ISO d'installation de Windows.",
          ],
          ["`E3003`", "La clé est trop petite pour les fichiers de l'ISO."],
          ["`E2004`", "Il manque `--yes` : Bonk n'écrit rien et ne pose jamais de question."],
          [
            "`E4004`",
            "Le système n'a pas autorisé l'accès à la clé. Relancez la commande et acceptez la demande.",
          ],
          [
            "`E4002`",
            "Un fichier relu diffère de l'ISO. Changez de port ou de lecteur, puis de clé.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "Dans un script",
      blocks: [
        text(
          "`windows-usb.sh` prend la clé, l'ISO et son SHA-256. Il finit avec le code de Bonk : 0 quand la clé est écrite et relue, sinon la classe que donne `bonk explain`. Le résultat JSON porte la table, les micrologiciels, le certificat, et le nombre de parties d'`install.wim` dans `wim_parts`.",
        ),
        WINDOWS.script,
        WINDOWS.run,
      ],
    },
  ],
};
