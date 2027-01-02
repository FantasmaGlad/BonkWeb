import { expect, it } from "vitest";
import type { GuidePageId } from "../../data/guidePages";
import { GUIDE_TEXTS } from "../../test/app";
import { textsOf } from "../../test/commands";

const DANGERS: Partial<Record<GuidePageId, readonly (readonly [en: string, fr: string])[]>> = {
  "write-usb": [
    [
      "Writing erases the whole drive: copy its files elsewhere first.",
      "L'écriture efface toute la clé : copiez d'abord ses fichiers ailleurs.",
    ],
    ["Allow only a file that comes from this site.", "N'autorisez qu'un fichier venu de ce site."],
    [
      "Unplug the other USB drives and external disks first.",
      "Débranchez d'abord les autres clés USB et les disques externes.",
    ],
    [
      "Select the line whose name and size are those of the drive.",
      "Sélectionnez la ligne dont le nom et la taille sont ceux de la clé.",
    ],
    ["The disk of the system is never offered.", "Le disque du système n'est jamais proposé."],
    [
      "Plug in only the one to erase: the list shows the same name and the same size for both.",
      "Ne branchez que celle à effacer : la liste montre le même nom et la même taille pour les deux.",
    ],
    [
      "Leave out the `mac-netinst` lines: they carry no processor name, but do not start on every PC.",
      "Écartez les lignes `mac-netinst` : elles ne portent pas de nom de processeur, mais ne démarrent pas sur tous les PC.",
    ],
    [
      "Check the image, then the disk to erase: its name and its size must be those of the drive.",
      "Vérifiez l'image, puis le disque à effacer : son nom et sa taille doivent être ceux de la clé.",
    ],
    [
      "Last check: after the button, the files of this drive are lost.",
      "Dernière vérification : après le bouton, les fichiers de cette clé sont perdus.",
    ],
    [
      'The button "Write and erase this disk" counts three seconds, then becomes active.',
      "Le bouton « Écrire et effacer ce disque » compte trois secondes, puis devient actif.",
    ],
    [
      "Select another line of the list. Nothing is written before the button.",
      "Sélectionnez une autre ligne de la liste. Rien n'est écrit avant le bouton.",
    ],
    [
      "Leave the drive plugged in while the bar moves.",
      "Laissez la clé branchée tant que la barre avance.",
    ],
    [
      "Bonk reads back everything it wrote, not the whole drive, and compares it with the image.",
      "Bonk relit tout ce qu'il a écrit, et non toute la clé, puis le compare à l'image.",
    ],
    [
      "The write is over, the check is not: do not unplug the drive.",
      "L'écriture est finie, la vérification ne l'est pas : ne débranchez pas la clé.",
    ],
    [
      'When "WRITE FINISHED" appears, close the message and unplug the drive.',
      "Quand « ÉCRITURE TERMINÉE » s'affiche, fermez le message et débranchez la clé.",
    ],
    [
      "If Windows offers to format it, refuse: formatting would erase the installer.",
      "Si Windows propose de la formater, refusez : le formatage effacerait le programme d'installation.",
    ],
    [
      "suspend BitLocker before changing Secure Boot, and keep the recovery key at hand",
      "suspendez BitLocker avant de changer Secure Boot, et gardez la clé de récupération sous la main",
    ],
  ],
  "reuse-usb": [
    [
      "Refuse while the drive must still start a PC: formatting would erase the installer.",
      "Refusez tant que la clé doit encore démarrer un PC : le formatage effacerait le programme d'installation.",
    ],
    [
      "Formatting erases the whole drive, the installer included. Finish the installation first, and copy elsewhere the files to keep.",
      "Le formatage efface toute la clé, programme d'installation compris. Finissez d'abord l'installation, et copiez ailleurs les fichiers à garder.",
    ],
    [
      "This command says what would be done, and erases nothing:",
      "Cette commande dit ce qui serait fait, et n'efface rien :",
    ],
    [
      "The answer does not give the model: check in the list of the first command that this identifier has the model and the size of the drive. Then erase it and format it.",
      "La réponse ne donne pas le modèle : vérifiez dans la liste de la première commande que cet identifiant a le modèle et la taille de la clé. Effacez-la ensuite et formatez-la.",
    ],
    [
      "`--yes` is missing: Bonk erased nothing and never asks a question.",
      "`--yes` manque : Bonk n'a rien effacé et ne pose jamais de question.",
    ],
  ],
  "windows-usb-linux-mac": [
    ["The write erases it whole.", "L'écriture l'efface en entier."],
    [
      "The hash differs from the one given: nothing was written.",
      "L'empreinte diffère de celle qui a été donnée : rien n'a été écrit.",
    ],
    [
      "`--yes` is missing: Bonk writes nothing and never asks a question.",
      "Il manque `--yes` : Bonk n'écrit rien et ne pose jamais de question.",
    ],
    [
      "suspend BitLocker before turning Secure Boot off, and keep the recovery key at hand",
      "suspendez BitLocker avant de désactiver Secure Boot, et gardez la clé de récupération à portée de main",
    ],
  ],
  "bootable-usb-android": [
    [
      "The write erases it whole: copy what it holds first.",
      "L'écriture l'efface en entier : copiez d'abord ce qu'elle contient.",
    ],
    [
      "The button becomes active three seconds after the image is chosen.",
      "Le bouton devient actif trois secondes après le choix de l'image.",
    ],
    [
      "The name and the size must be those of the drive plugged into the phone.",
      "Le nom et la taille doivent être ceux de la clé branchée au téléphone.",
    ],
    ["Leave the drive plugged in until the result.", "Laissez la clé branchée jusqu'au résultat."],
    ["The drive can be unplugged.", "La clé peut être débranchée."],
    ["The hash differs: nothing was written.", "L'empreinte diffère : rien n'a été écrit."],
    [
      "writes nothing when the list does not hold exactly one drive",
      "n'écrit rien si la liste ne contient pas exactement une clé",
    ],
  ],
  "multiboot-usb": [
    [
      "The preparation erases it whole; later additions erase nothing.",
      "La préparation l'efface en entier ; les ajouts suivants n'effacent rien.",
    ],
    ["Prepare the drive, which erases it:", "Préparez la clé, ce qui l'efface :"],
    ["`bonk vault init` prepares it, and erases it.", "`bonk vault init` la prépare, et l'efface."],
    [
      "It first downloads each image and checks its hash, then erases the drive and adds the images.",
      "Il télécharge d'abord chaque image et contrôle son empreinte, puis efface la clé et ajoute les images.",
    ],
  ],
  "verify-iso": [
    [
      "The write starts only if the hash is the right one.",
      "L'écriture ne commence que si l'empreinte est la bonne.",
    ],
    ["The hash differs, and nothing was written.", "L'empreinte diffère, et rien n'a été écrit."],
    [
      "`--dry-run` in place of `--yes` checks the file and writes nothing.",
      "`--dry-run` à la place de `--yes` contrôle le fichier sans rien écrire.",
    ],
  ],
  automate: [
    [
      "Bonk itself never asks a question: without `--yes`, it writes nothing and ends with code 2.",
      "Bonk lui-même ne pose jamais de question : sans `--yes`, il n'écrit rien et finit avec le code 2.",
    ],
    [
      "It writes nothing to the drive, but it downloads the image:",
      "Il n'écrit rien sur la clé, mais il télécharge l'image :",
    ],
    ["refuses any write to a disk:", "refuse toute écriture sur un disque :"],
    [
      "Copy into `drives.txt` the identifier of each drive to erase, one per line:",
      "Recopiez dans `drives.txt` l'identifiant de chaque clé à effacer, un par ligne :",
    ],
    [
      "Never fill this file with the whole list: a personal drive plugged in that day would be erased too.",
      "Ne remplissez jamais ce fichier avec toute la liste : une clé personnelle branchée ce jour-là serait effacée aussi.",
    ],
    [
      "The script writes every drive of the list, then ends with 0",
      "Le script écrit toutes les clés de la liste, puis finit avec 0",
    ],
    [
      "Two drives with the same serial number can have the same identifier. The script refuses an identifier that appears twice among the connected drives, at the start and again before each write: unplug the other drive.",
      "Deux clés qui portent le même numéro de série peuvent avoir le même identifiant. Le script refuse un identifiant présent deux fois parmi les clés branchées, au départ puis avant chaque écriture : débranchez l'autre clé.",
    ],
    [
      "After Ctrl+C, the script stops the writes in progress, starts no other, waits for them to end, then exits with 130. A drive whose write was stopped is not usable: write it again.",
      "Après Ctrl+C, le script arrête les écritures en cours, n'en commence aucune autre, attend leur fin, puis finit avec 130. Une clé dont l'écriture a été arrêtée n'est pas utilisable : écrivez-la de nouveau.",
    ],
    [
      "whose last line is the result or the error, unless the write was stopped. `written.txt`, in the same folder, lists the drives written and read back.",
      "dont la dernière ligne est le résultat ou l'erreur, sauf si l'écriture a été arrêtée. `written.txt`, dans le même dossier, liste les clés écrites et relues.",
    ],
    [
      "Label a drive only once its line says that it was written and read back.",
      "N'étiquetez une clé qu'une fois que sa ligne la dit écrite et relue.",
    ],
  ],
};

const textOf = (code: "en" | "fr", guide: GuidePageId): string =>
  GUIDE_TEXTS[code][guide].parts.flatMap(({ blocks }) => blocks.flatMap(textsOf)).join("\n");

const cases = (Object.keys(DANGERS) as GuidePageId[]).flatMap((guide) =>
  (DANGERS[guide] ?? []).map(([en, fr]) => ({ guide, en, fr })),
);

it.each(cases)("$guide warns word for word, in English and in French: $en", (danger) => {
  expect(textOf("en", danger.guide)).toContain(danger.en);
  expect(textOf("fr", danger.guide)).toContain(danger.fr);
});
