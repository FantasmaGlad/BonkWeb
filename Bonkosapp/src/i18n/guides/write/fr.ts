import { figureFr } from "../../../data/figures/fr";
import {
  ADVANCED_STARTUP_PAGE,
  NOVO_PAGE,
  OPEN_APP_PAGE,
  SECURE_BOOT_PAGE,
  THIRD_PARTY_CA_PAGE,
} from "../../../data/makerPages";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { bootKeys, figure, rows, steps, text } from "../blocks";

const PREPARE: readonly GuidePart[] = [
  {
    id: "need",
    title: "Avant de commencer",
    blocks: [
      text(
        "Une clé USB au moins aussi grande que le système : 8 Go suffisent pour la plupart, 16 Go pour presque tous, Windows récent compris. L'écriture efface toute la clé : copiez d'abord ses fichiers ailleurs.",
      ),
      text(
        "Un ordinateur relié au réseau. Bonk télécharge le système chez son éditeur et le contrôle.",
      ),
    ],
  },
  {
    id: "install",
    title: "1. Installer Bonk",
    blocks: [
      text(
        "Ouvrez la [page de téléchargement](/install/) sur cet ordinateur, prenez le fichier de son système et ouvrez-le.",
      ),
      rows(
        [
          "Windows",
          "Ouvrez le fichier .exe, puis trouvez Bonk dans le menu Démarrer. SmartScreen peut retenir un fichier qu'il voit rarement : ses détails montrent le bouton qui le lance quand même.",
        ],
        [
          "macOS",
          `Ouvrez le fichier .dmg, puis glissez Bonk dans le dossier Applications. Si macOS le retient la première fois, autorisez-le dans les réglages du système, sous Confidentialité et sécurité ([page d'Apple](${OPEN_APP_PAGE})).`,
        ],
        [
          "Linux",
          "Ouvrez le fichier .deb ou .rpm, ou tapez la commande que la page donne pour votre gestionnaire de paquets.",
        ],
        [
          "Android",
          "Un téléphone écrit aussi la clé : voir la [page sur Android](/docs/bootable-usb-android/).",
        ],
      ),
      text(
        "N'autorisez qu'un fichier venu de ce site. Le guide dit comment [vérifier sa signature](/docs/#release).",
      ),
    ],
  },
];

const CHOOSE: readonly GuidePart[] = [
  {
    id: "drive",
    title: "2. Choisir la clé",
    blocks: [
      text(
        "Débranchez d'abord les autres clés USB et les disques externes. Branchez la clé, ouvrez Bonk, puis sélectionnez la clé dans la liste.",
      ),
      figure(
        figureFr("write-drive"),
        "La fenêtre de Bonk : une clé USB de 15,7 Go dans la liste, sélectionnée, avec son nom et sa taille.",
        "Sélectionnez la ligne dont le nom et la taille sont ceux de la clé.",
      ),
      rows(
        [
          "Ce qui s'affiche",
          "Le panneau « ÉCRIRE UNE IMAGE SUR CE DISQUE » s'ouvre à côté de la liste. Le disque du système n'est jamais proposé.",
        ],
        [
          "Plusieurs clés dans la liste",
          "Débranchez la bonne : sa ligne disparaît en quelques secondes. Rebranchez-la et sélectionnez la ligne qui revient.",
        ],
        [
          "Deux clés identiques",
          "Ne branchez que celle à effacer : la liste montre le même nom et la même taille pour les deux.",
        ],
        [
          "Aucune clé dans la liste",
          "Essayez un autre port de l'ordinateur, sans hub. Sous macOS, autorisez l'accès aux volumes amovibles.",
        ],
      ),
    ],
  },
  {
    id: "system",
    title: "3. Choisir le système",
    blocks: [
      text(
        "Ouvrez « Choisir un système... », tapez un nom, puis choisissez une ligne. Sur la capture, `netinst` trouve les programmes d'installation de Debian. La recherche de la fenêtre ne lit pas la version : tapez `debian`, et non `Debian 13`.",
      ),
      figure(
        figureFr("write-system"),
        "La liste des systèmes ouverte : « netinst » dans le champ de recherche, puis les images qui correspondent, chacune avec son nom et sa version.",
        "Pour un PC à processeur Intel ou AMD, prenez ici « Debian 13.8.0 netinst », et non la première ligne.",
      ),
      rows(
        [
          "Quelle ligne prendre",
          "Pour un PC à processeur Intel ou AMD, une ligne sans nom de processeur. Écartez les lignes `mac-netinst` : elles ne portent pas de nom de processeur, mais ne démarrent pas sur tous les PC. `aarch64` vaut pour les ordinateurs ARM64, `riscv64` pour RISC-V, `i686` pour les PC 32 bits.",
        ],
        [
          "Ce que veut dire `netinst`",
          "Un programme d'installation qui prend le reste du système sur le réseau pendant l'installation.",
        ],
        [
          "La liste reste vide",
          "Raccourcissez la recherche. Si aucun système ne s'affiche, l'ordinateur ne joint pas le réseau.",
        ],
      ),
    ],
  },
  {
    id: "summary",
    title: "4. Lire le récapitulatif",
    blocks: [
      text(
        "Vérifiez l'image, puis le disque à effacer : son nom et sa taille doivent être ceux de la clé.",
      ),
      figure(
        figureFr("write-summary"),
        "Le récapitulatif : le disque à effacer, l'avertissement que toutes ses données seront perdues, et le bouton actif qui lance l'écriture.",
        "Dernière vérification : après le bouton, les fichiers de cette clé sont perdus.",
      ),
      rows(
        [
          "Ce qui s'affiche",
          "Le bouton « Écrire et effacer ce disque » compte trois secondes, puis devient actif.",
        ],
        [
          "Ce n'est pas la bonne clé",
          "Sélectionnez une autre ligne de la liste. Rien n'est écrit avant le bouton.",
        ],
        [
          "Une ligne sur Secure Boot",
          "Elle dit quels PC acceptent cette clé. La dernière partie de cette page dit quoi faire si l'un d'eux la refuse.",
        ],
      ),
    ],
  },
];

const WRITE: readonly GuidePart[] = [
  {
    id: "write",
    title: "5. Écrire",
    blocks: [
      text(
        "Choisissez « Écrire et effacer ce disque ». Le système peut demander votre mot de passe : il protège les disques, et Bonk a besoin de son autorisation.",
      ),
      figure(
        figureFr("write-progress"),
        "L'écriture en cours : la quantité écrite, le total, la vitesse et un bouton pour annuler.",
        "Laissez la clé branchée tant que la barre avance.",
      ),
      rows(
        [
          "Ce qui s'affiche",
          "D'abord « Téléchargement », puis « Contrôle de l'image », puis « Écriture » avec la quantité écrite.",
        ],
        [
          "`E3008`",
          "Le téléchargement s'est arrêté. Recommencez : il reprend où il en était, et la clé est intacte.",
        ],
        ["`E4004`", "L'autorisation a été refusée. Recommencez et acceptez la demande."],
        [
          "`E4001`",
          "L'écriture s'est arrêtée, par exemple parce que la clé a été débranchée. Récrivez la clé en entier.",
        ],
      ),
    ],
  },
  {
    id: "check",
    title: "6. Attendre la vérification",
    blocks: [
      text(
        "Bonk relit tout ce qu'il a écrit, et non toute la clé, puis le compare à l'image. Il n'y a rien à faire.",
      ),
      figure(
        figureFr("write-verify"),
        "La vérification en cours : la quantité relue, le total, la vitesse et un bouton pour annuler.",
        "L'écriture est finie, la vérification ne l'est pas : ne débranchez pas la clé.",
      ),
      rows([
        "`E4002`",
        "La clé ne contient pas ce qui a été écrit. Récrivez-la sur un autre port, sans hub. Si l'erreur revient, la clé est usée : prenez-en une autre.",
      ]),
    ],
  },
  {
    id: "done",
    title: "7. Prendre la clé",
    blocks: [
      text("Quand « ÉCRITURE TERMINÉE » s'affiche, fermez le message et débranchez la clé."),
      figure(
        figureFr("write-done"),
        "Le résultat : l'écriture est terminée, la clé a été relue et vérifiée.",
        "La clé est prête.",
      ),
      rows([
        "L'ordinateur dit la clé vide ou illisible",
        "C'est attendu, et la clé est bonne. Si Windows propose de la formater, refusez : le formatage effacerait le programme d'installation. Voir la page pour [rendre la clé aux fichiers](/docs/reuse-usb/).",
      ]),
    ],
  },
];

const START: readonly GuidePart[] = [
  {
    id: "boot",
    title: "8. Démarrer le PC sur la clé",
    blocks: [
      steps(
        "Enregistrez votre travail, puis éteignez le PC qui recevra le système.",
        "Branchez-y la clé, directement, sans hub.",
        "Allumez-le et appuyez aussitôt, plusieurs fois, sur la touche de son menu de démarrage.",
        "Dans le menu, choisissez la clé USB. Si deux lignes la nomment, prenez celle qui commence par UEFI.",
      ),
      bootKeys(
        {
          acer: ["Acer", "`F12`, une fois ce menu activé dans les réglages ouverts par `F2`."],
          apple: ["Apple, Mac à processeur Intel", "`Option`, maintenue."],
          asusLaptop: [
            "ASUS, portable",
            "`Esc`, maintenue avant d'appuyer sur le bouton d'allumage.",
          ],
          asusBoard: ["ASUS, carte mère", "`F8`."],
          dell: ["Dell", "`F12`."],
          gigabyte: ["Gigabyte, carte mère", "`F12`."],
          hp: ["HP", "`Esc`, puis `F9`."],
          lenovo: [
            "Lenovo",
            `\`F12\`, ou \`Fn\` et \`F12\` ensemble. Sur un IdeaPad éteint, le petit bouton Novo ouvre un menu qui y mène aussi ([page sur ce bouton](${NOVO_PAGE})).`,
          ],
          msiBoard: ["MSI, carte mère", "`F11`."],
          surface: [
            "Microsoft Surface",
            "Maintenez le bouton de volume bas, appuyez sur le bouton d'allumage, et relâchez le premier quand des points tournent sous le logo.",
          ],
        },
        "Page de {brand}",
      ),
      text(
        "Pour une autre marque, le manuel du PC ou son premier écran nomme la touche du menu de démarrage.",
      ),
      text(
        `Sans touche, Windows sait aussi redémarrer sur un périphérique USB : ses paramètres, sous Système, puis Récupération, ouvrent le démarrage avancé ([page de Microsoft](${ADVANCED_STARTUP_PAGE})).`,
      ),
      text(
        "Le menu de démarrage vaut pour une fois : l'ordre habituel des disques reste tel quel. Si vous avez plutôt changé cet ordre dans les réglages du micrologiciel, remettez le disque interne en premier après l'installation. Sinon, le programme d'installation s'ouvre de nouveau à chaque démarrage.",
      ),
    ],
  },
  {
    id: "refused",
    title: "Si le PC ne démarre pas sur la clé",
    blocks: [
      rows(
        [
          "Le système habituel s'ouvre",
          "La touche est venue trop tard. Éteignez complètement le PC, puis appuyez sur la touche dès qu'il s'allume.",
        ],
        [
          "La clé n'est pas dans le menu",
          "Essayez un autre port du PC. Une clé écrite pour un autre processeur n'y figure pas non plus : vérifiez la ligne choisie au point 3.",
        ],
        [
          "Un message sur Secure Boot, ou une violation de sécurité",
          `Ce PC ne fait pas confiance à la signature du système. Certains PC ont un réglage qui accepte le certificat tiers de Microsoft ([exemple de Lenovo](${THIRD_PARTY_CA_PAGE})). Sinon, désactivez Secure Boot le temps de l'installation ([page de Microsoft](${SECURE_BOOT_PAGE})), puis réactivez-le si le système installé démarre avec lui.`,
        ],
      ),
      text(
        "Sur un PC où BitLocker chiffre Windows, suspendez BitLocker avant de changer Secure Boot, et gardez la clé de récupération sous la main : Windows peut la demander ensuite.",
      ),
    ],
  },
];

export const writeFr: GuidePageText = {
  title: "Créer une clé USB amorçable, une image par étape | Bonk",
  description:
    "Une première clé d'installation, avec une image par étape : choisir la clé, le système, lire le récapitulatif, écrire, puis démarrer le PC. Sans commande.",
  intro:
    "D'une clé USB vide à un PC qui démarre dessus. Chaque étape donne une action, ce qui s'affiche alors, et quoi faire quand autre chose s'affiche. Aucune commande n'est nécessaire.",
  parts: [...PREPARE, ...CHOOSE, ...WRITE, ...START],
};
