import { UBUNTU_CHECK, UBUNTU_FINGERPRINT, VERIFY } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, steps, text } from "../blocks";

export const verifyFr: GuidePageText = {
  title: "Vérifier une ISO : SHA-256 sous Windows, macOS et Linux | Bonk",
  description:
    "Calculer le SHA-256 d'une ISO sous Windows, macOS ou Linux, le comparer à celui de l'éditeur, contrôler la signature, et laisser Bonk refuser un écart.",
  intro:
    "Calculez le SHA-256 du fichier et comparez-le à celui que donne son éditeur. Si les 64 caractères sont les mêmes, le fichier est celui dont l'éditeur a calculé l'empreinte. S'ils diffèrent, téléchargez-le de nouveau et n'écrivez rien.",
  parts: [
    {
      id: "need",
      title: "Ce qu'il faut",
      blocks: [
        text(
          "L'image telle qu'elle a été téléchargée. L'empreinte d'une image compressée se calcule avant de la décompresser, sauf si son éditeur dit le contraire.",
        ),
        text(
          "Le SHA-256 que donne son éditeur, sur la page de téléchargement ou dans un fichier comme `SHA256SUMS` ou `CHECKSUM`. La page d'un [système](/images/) nomme ce fichier et donne l'empreinte de ses images présentes au catalogue.",
        ),
      ],
    },
    {
      id: "proof",
      title: "Ce que prouve une empreinte, ce que prouve une signature",
      blocks: [
        text(
          "Une empreinte égale prouve que le fichier n'a pas changé, par accident ou à dessein, depuis qu'elle a été calculée. Elle ne dit pas qui l'a calculée : qui peut remplacer l'image sur un serveur peut aussi remplacer l'empreinte posée à côté.",
        ),
        text(
          "Une signature valide prouve que le détenteur d'une clé a signé le fichier d'empreintes. Elle vaut une fois établi que l'empreinte de cette clé est celle que donne l'éditeur, lue ailleurs qu'à côté de l'image.",
        ),
      ],
    },
    {
      id: "compute",
      title: "Calculer l'empreinte",
      blocks: [
        text("Windows, dans PowerShell. SHA-256 est son algorithme par défaut :"),
        VERIFY.powershell,
        text("Windows, dans l'invite de commandes. L'algorithme doit être nommé :"),
        VERIFY.prompt,
        text("macOS :"),
        VERIFY.macos,
        text("Linux :"),
        VERIFY.linux,
        text("Tout système où Bonk est installé, avec aussi SHA-512, SHA-1 et MD5 :"),
        VERIFY.bonk,
      ],
    },
    {
      id: "compare",
      title: "La comparer",
      blocks: [
        text(
          "Avec le `SHA256SUMS` de l'éditeur dans le dossier de l'image, une seule commande calcule et compare. Sous Linux :",
        ),
        VERIFY.compareLinux,
        text("Sous macOS :"),
        VERIFY.compareMacos,
        text(
          "La recherche par SHA-256 de la [page des systèmes](/images/) fait l'inverse : collez une empreinte, elle nomme l'image du catalogue qui la porte. Une empreinte qu'elle ne connaît pas ne prouve rien contre le fichier, qui peut être une autre version.",
        ),
      ],
    },
    {
      id: "write",
      title: "Laisser Bonk la contrôler avant l'écriture",
      blocks: [
        text(
          "Bonk calcule l'empreinte du fichier avant de toucher à la clé, et refuse d'écrire si elle diffère. Dans la fenêtre :",
        ),
        steps(
          "Sélectionnez la clé, puis ouvrez « Autre image ou options... ».",
          "Choisissez le fichier, puis donnez son SHA-256, ou le chemin ou l'adresse de `SHA256SUMS`.",
          "Choisissez « Écrire et effacer ce disque ». L'écriture ne commence que si l'empreinte est la bonne.",
        ),
        text("En ligne de commande :"),
        VERIFY.write,
        text(
          "`--sha256 <HEX>` prend l'empreinte elle-même. `--dry-run` à la place de `--yes` contrôle le fichier sans rien écrire. Une image du catalogue ne demande ni l'une ni l'autre option : son empreinte vient avec elle.",
        ),
      ],
    },
    {
      id: "signature",
      title: "Contrôler la signature du fichier d'empreintes",
      blocks: [
        text(
          `Exemple avec Ubuntu, qui signe \`SHA256SUMS\` dans \`SHA256SUMS.gpg\`. Les étapes viennent de la page de Canonical [Verify an Ubuntu image](${UBUNTU_CHECK}). Sous Linux, téléchargez les clés et affichez leurs empreintes :`,
        ),
        VERIFY.keys,
        text(
          `Les images sont signées par la clé Ubuntu CD Image Automatic Signing Key. Son empreinte sur la page de Canonical est \`${UBUNTU_FINGERPRINT}\` ; celle qui s'affiche doit être la même. Ensuite, avec l'image et les deux fichiers dans le dossier :`,
        ),
        VERIFY.signature,
        text(
          "Chaque éditeur a ses fichiers et ses clés : la page de son [système](/images/) renvoie aux explications.",
        ),
      ],
    },
    {
      id: "result",
      title: "Résultat attendu",
      blocks: [
        text(
          "Les 64 caractères sont les mêmes. PowerShell les écrit en majuscules, les autres outils en minuscules : l'empreinte est la même.",
        ),
        text(
          "Avec `SHA256SUMS`, la réponse est `ubuntu.iso: OK`. Pour la signature, `gpgv` répond `Good signature` et nomme la clé.",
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
            "L'empreinte diffère, et rien n'a été écrit. Le téléchargement est incomplet ou altéré, ou l'empreinte est celle d'une autre version : reprenez les deux chez l'éditeur.",
          ],
          [
            "`E3007`",
            "L'image est plus courte qu'elle ne le déclare, comme après un téléchargement interrompu. Bonk le dit même sans empreinte.",
          ],
          ["`E3001`", "Le fichier ne se lit pas : mauvais chemin, ou droits insuffisants."],
          [
            "`E0001`",
            "`SHA256SUMS` n'a pas de ligne pour ce fichier. L'empreinte y est cherchée sous le nom de l'image : redonnez au fichier son nom d'origine.",
          ],
        ),
        text("`bonk explain E3005` donne les causes et le remède d'un code."),
      ],
    },
    {
      id: "script",
      title: "Dans un script",
      blocks: [
        text(
          "`verify.sh` prend le fichier et le SHA-256 attendu. Il finit avec le code 0 s'ils concordent, 6 si l'empreinte diffère ou si le fichier ne se lit pas, et 2 si le second argument n'a pas 64 caractères.",
        ),
        VERIFY.script,
        text("Le même pour Windows, `verify.ps1` :"),
        VERIFY.scriptWindows,
        text(
          "Un script qui écrit ensuite n'a besoin ni de l'un ni de l'autre : `bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes --json` fait le même contrôle et finit avec le code 6 avant de toucher à la clé. `bonk explain` liste chaque erreur avec son code de sortie.",
        ),
      ],
    },
  ],
};
