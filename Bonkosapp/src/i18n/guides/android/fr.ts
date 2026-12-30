import { figureFr } from "../../../data/figures/fr";
import { ANDROID } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const androidFr: GuidePageText = {
  title: "Créer une clé USB bootable depuis un téléphone Android | Bonk",
  description:
    "Écrire une clé d'installation Linux ou Windows depuis un téléphone ou une tablette Android, avec un adaptateur USB et sans root : application ou Termux.",
  intro:
    "L'application Bonk écrit une image amorçable sur une clé USB branchée à un téléphone ou à une tablette Android, sans root et sans ordinateur. Elle télécharge l'image chez son éditeur, contrôle son SHA-256, l'écrit, puis relit la clé.",
  parts: [
    {
      id: "need",
      title: "Ce qu'il faut",
      blocks: [
        text(
          "Android 8.0 ou plus récent, sur un appareil ARM64 ou x86_64 dont le port USB accepte les accessoires (USB hôte, aussi appelé OTG).",
        ),
        text(
          "L'application Bonk, depuis la [page de téléchargement](/install/), et un adaptateur si la clé n'entre pas dans le port. Une carte SD passe par un lecteur USB.",
        ),
        text(
          "Une clé au moins aussi grande que l'image. L'écriture l'efface en entier : copiez d'abord ce qu'elle contient.",
        ),
      ],
    },
    {
      id: "app",
      title: "Écrire la clé avec l'application",
      blocks: [
        steps(
          "Branchez la clé au téléphone et ouvrez Bonk.",
          "Choisissez « Autoriser l'accès », puis acceptez la demande d'Android. Bonk ne lit que les clés autorisées ainsi.",
          "Sélectionnez la clé, puis choisissez un système dans le menu du catalogue : le lien et l'empreinte viennent avec lui.",
        ),
        figure(
          figureFr("android-system"),
          "Le catalogue de l'application ouvert sur Debian : chaque image avec sa version, un bouton pour la télécharger et un pour l'écrire.",
          "Le bouton « Catalogue » y mène aussi : « Écrire cette image » choisit l'image de sa carte.",
        ),
        stepsFrom(
          4,
          "Pour un fichier du téléphone ou une adresse https://, ouvrez plutôt « Autre image ou options... » et donnez le SHA-256 de l'éditeur. Une adresse l'exige.",
          "Lisez le récapitulatif, puis choisissez « Écrire et effacer ce disque ». Le bouton devient actif trois secondes après le choix de l'image.",
        ),
        figure(
          figureFr("android-write"),
          "Le récapitulatif sur le téléphone : l'image, le disque à effacer, l'avertissement que toutes ses données seront perdues et le bouton qui lance l'écriture.",
          "Le nom et la taille doivent être ceux de la clé branchée au téléphone.",
        ),
        stepsFrom(
          6,
          "Laissez la clé branchée jusqu'au résultat. Une autre application peut servir pendant ce temps.",
        ),
        figure(
          figureFr("android-progress"),
          "L'écriture en cours sur le téléphone : la quantité écrite, la vitesse, la barre et un bouton pour annuler.",
          "La clé reste branchée, même quand une autre application est ouverte.",
        ),
        text(
          "Une ISO Windows s'extrait depuis le téléphone comme depuis un ordinateur : la page sur la [clé Windows](/docs/windows-usb-linux-mac/) dit quelle ISO prendre. Sur un Chromebook, partagez d'abord la clé avec Google Play Store.",
        ),
      ],
    },
    {
      id: "termux",
      title: "L'écrire en ligne de commande, dans Termux",
      blocks: [
        text(
          "La commande `bonk` fonctionne dans Termux sans root, avec l'application Termux:API de la même source que Termux. La [page de téléchargement](/install/) donne son installation. Trouvez le chemin de la clé :",
        ),
        ANDROID.devices,
        text(
          "`termux-usb` demande l'accès à Android, puis lance Bonk avec cet accès. Notez l'identifiant de la clé, puis écrivez une image du catalogue, dont `bonk catalog list` donne l'identifiant `<ID>` :",
        ),
        ANDROID.list,
        ANDROID.write,
        text(
          "Termux ne garde pas le téléphone éveillé : lancez `termux-wake-lock` avant une écriture et `termux-wake-unlock` après.",
        ),
      ],
    },
    {
      id: "result",
      title: "Résultat attendu",
      blocks: [
        text(
          "Bonk donne la taille écrite et dit que la clé a été relue et vérifiée. Branchez la clé à l'ordinateur, ouvrez son menu de démarrage quand il s'allume, et choisissez la clé.",
        ),
        figure(
          figureFr("android-result"),
          "Le résultat sur le téléphone : l'écriture est terminée, la clé a été relue et vérifiée.",
          "La clé peut être débranchée.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Ce qui peut échouer",
      blocks: [
        rows(
          [
            "Aucune clé dans la liste",
            "L'accès a été refusé, l'adaptateur ne transporte pas de données, ou le port n'accepte aucun accessoire. Débranchez la clé, rebranchez-la et autorisez l'accès.",
          ],
          [
            "`E1003`",
            "La clé n'est plus à ce chemin : elle a été débranchée. Dans Termux, `termux-usb -l` donne le nouveau, et l'identifiant change avec lui.",
          ],
          ["`E3003`", "L'image, une fois décompressée, est plus grande que la clé."],
          ["`E3005`", "L'empreinte diffère : rien n'a été écrit. Téléchargez l'image de nouveau."],
          [
            "`E4001`",
            "L'écriture a été interrompue, par exemple par un adaptateur débranché. Écrivez de nouveau la clé en entier.",
          ],
          [
            "`E4002`",
            "La clé relue diffère de l'image. Recommencez sans concentrateur ou avec un autre adaptateur, puis avec une autre clé.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "Dans un script",
      blocks: [
        text(
          "`write.sh` écrit sur la clé que `termux-usb` lui confie, et n'écrit rien si la liste ne contient pas exactement une clé. Il garde le résultat dans `result.json`, et lit la liste avec `jq` :",
        ),
        ANDROID.jq,
        ANDROID.script,
        text(
          "`phone.sh`, dans le même dossier, prend le chemin de la clé et l'identifiant d'une image. Il garde le téléphone éveillé et finit avec le code de Bonk : 0 quand la clé est écrite et relue, sinon la classe que donne `bonk explain`. Si Android refuse l'accès, le code est 1.",
        ),
        ANDROID.launcher,
        ANDROID.run,
      ],
    },
  ],
};
