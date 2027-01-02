import { figureFr } from "../../../data/figures/fr";
import { VAULT } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, text } from "../blocks";

export const vaultFr: GuidePageText = {
  title: "Mettre plusieurs ISO Linux sur une seule clé USB | Bonk",
  description:
    "Garder plusieurs images ISO sur une clé USB et en choisir une au démarrage : systèmes acceptés, Secure Boot, BitLocker, fenêtre, commandes, script.",
  intro:
    "Un coffre Bonk est une clé USB qui garde des images ISO côte à côte et démarre celle que l'on choisit dans un menu, en BIOS et en UEFI, Secure Boot désactivé. Ajouter un système copie un fichier, et les autres restent.",
  parts: [
    {
      id: "need",
      title: "Ce qu'il faut",
      blocks: [
        text(
          "Une clé plus grande que toutes les images réunies. La préparation l'efface en entier ; les ajouts suivants n'effacent rien.",
        ),
        text(
          "Une connexion réseau pour la préparation : le chargeur de démarrage GRUB vient du catalogue signé, et Bonk contrôle son empreinte.",
        ),
        text(
          "Des images ISO des systèmes acceptés, prises dans le catalogue ou déjà téléchargées.",
        ),
      ],
    },
    {
      id: "systems",
      title: "Systèmes acceptés",
      blocks: [
        text(
          "Le menu démarre les images live de Debian, d'Ubuntu et de Fedora, et de systèmes construits sur eux, Linux Mint, Arch Linux, Manjaro, Garuda Linux, OpenMandriva, Mageia, antiX et MX Linux. Il démarre aussi le programme d'installation Anaconda (Fedora, Rocky Linux, AlmaLinux, CentOS Stream) et le programme d'installation Agama d'openSUSE.",
        ),
        text(
          "GParted et Clonezilla démarrent aussi depuis le menu. Le programme d'installation netinst de Debian, non : Bonk le refuse par E7004.",
        ),
        text(
          "Bonk reconnaît une image à son contenu, pas à son nom, et dit avant la copie si le menu sait la démarrer :",
        ),
        VAULT.family,
        text(
          "Windows et NixOS ne démarrent pas depuis un coffre et demandent chacun leur clé : voir la [clé Windows](/docs/windows-usb-linux-mac/) et le [mode hybride](/docs/#hybrid).",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot et BitLocker",
      blocks: [
        text(
          "Désactivez Secure Boot dans les réglages du micrologiciel de l'ordinateur : Microsoft ne signe pas le GRUB du coffre.",
        ),
        text(
          "Sur un PC où BitLocker chiffre Windows, suspendez d'abord BitLocker, et gardez la clé de récupération à portée de main : Windows peut la demander après un changement de Secure Boot.",
        ),
      ],
    },
    {
      id: "window",
      title: "Avec la fenêtre",
      blocks: [
        steps(
          "Sélectionnez la clé, puis « Utiliser comme coffre (plusieurs images ISO)... ».",
          "Choisissez « Préparer en coffre... », lisez l'avertissement, puis « Effacer et préparer ».",
          "Choisissez « Ajouter une ISO... » pour chaque image. Bonk contrôle sa famille, la copie, puis la relit.",
        ),
        figure(
          figureFr("vault-images"),
          "Le panneau du coffre : deux images avec leur taille, Clonezilla et GParted, puis les boutons pour ajouter une ISO, mettre à jour GRUB et fermer.",
          "La liste montre chaque image déjà copiée et relue : ajoutez-en autant que la clé en contient.",
        ),
        text(
          "L'application Android a le même panneau. Ajoutez les images avec Bonk plutôt qu'avec un gestionnaire de fichiers : Bonk copie chacune d'un seul tenant et note la position dont certains systèmes ont besoin pour démarrer.",
        ),
      ],
    },
    {
      id: "command-line",
      title: "En ligne de commande",
      blocks: [
        text("Préparez la clé, ce qui l'efface :"),
        VAULT.init,
        text(
          "Ajoutez une image du catalogue. Bonk la télécharge, contrôle son empreinte, puis la copie :",
        ),
        VAULT.image,
        text(
          "Ou un fichier déjà téléchargé. `bonk vault add` ne prend pas d'empreinte : comparez d'abord celle du fichier à celle de l'éditeur.",
        ),
        VAULT.file,
        text("Voyez ce que porte le coffre :"),
        VAULT.list,
        text(
          "Retirer une image, mettre GRUB à jour et les clés de plus de 2 Tio sont dans la [référence du coffre](/docs/#vault).",
        ),
      ],
    },
    {
      id: "result",
      title: "Résultat attendu",
      blocks: [
        text(
          "`bonk vault list` donne le nom et la taille de chaque image. Démarré depuis la clé, l'ordinateur affiche le menu du coffre : choisissez une image, et son propre démarrage suit.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Ce qui peut échouer",
      blocks: [
        rows(
          [
            "`E7004`",
            "Le menu ne sait pas démarrer cette ISO. Écrivez-la sur une clé à elle avec `bonk disk write`.",
          ],
          [
            "`E7005`",
            "Aucun espace libre d'un seul tenant n'est aussi grand que l'ISO. Retirez une image, ou préparez une clé plus grande.",
          ],
          ["`E7006`", "Une ISO de ce nom est déjà sur le coffre."],
          [
            "`E7003`",
            "La clé n'est pas un coffre, ou son volume est endommagé. `bonk vault init` la prépare, et l'efface.",
          ],
          [
            "`E3009`",
            "Le catalogue ne se lit pas : GRUB ne peut pas être téléchargé. `bonk network check` montre la route utilisée.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "Dans un script",
      blocks: [
        text(
          "`vault.sh` prend la clé, puis les identifiants des images du catalogue. Il télécharge d'abord chaque image et contrôle son empreinte, puis efface la clé et ajoute les images. Il s'arrête à la première erreur avec le code de Bonk ; les résultats JSON restent dans le dossier. Le code 0 veut dire que chaque image a été copiée et relue.",
        ),
        VAULT.script,
        VAULT.run,
      ],
    },
  ],
};
