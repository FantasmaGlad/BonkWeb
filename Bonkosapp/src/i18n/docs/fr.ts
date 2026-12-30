import type { Guide } from "../../types/guide";
import { burnFr } from "./burn/fr";
import { releaseFr } from "./release/fr";

export const guidesFr: readonly Guide[] = [
  {
    id: "start",
    title: "Avant de commencer",
    summary: "Ce que fait Bonk, et ce qu'il lui faut.",
    blocks: [
      {
        kind: "text",
        text: "Bonk écrit une image amorçable sur une clé USB ou une carte SD : installateur Linux, BSD ou Windows, système live, outil de secours. Sous Linux et Android, il [grave aussi des disques](/docs/#burn). L'écriture efface toute la clé : copiez d'abord ce que vous voulez garder.",
      },
      {
        kind: "text",
        text: "Récupérez Bonk sur la [page de téléchargement](/install/). Un seul programme porte la fenêtre et la commande `bonk` sous Linux, FreeBSD, Windows et macOS ; sous Android, l'application Bonk écrit la clé. Les images viennent du [catalogue](/images/) : liens officiels et empreintes SHA-256, relus chaque jour chez chaque éditeur.",
      },
      {
        kind: "text",
        text: "Il faut une clé au moins aussi grande que l'image, et une connexion réseau sauf si l'image est déjà sur cet ordinateur. Bonk demande au système le droit d'écrire sur un disque quand il en a besoin.",
      },
    ],
  },
  {
    id: "window",
    title: "Écrire une clé avec la fenêtre",
    summary: "Choisir la clé, puis l'image, puis confirmer.",
    blocks: [
      {
        kind: "text",
        text: "Chaque étape d'une première clé a son image sur la [page illustrée](/docs/write-usb/) : la clé, le système, le récapitulatif, l'écriture et la vérification.",
      },
      {
        kind: "text",
        text: "Pour un fichier de cet ordinateur ou une adresse https://, ouvrez « Autre image ou options... » au lieu du menu du catalogue. Donnez l'empreinte SHA-256 de l'éditeur, ou le chemin ou l'adresse de son fichier SHA256SUMS : Bonk la contrôle avant de toucher à la clé. Une adresse l'exige.",
      },
      {
        kind: "text",
        text: "Une fois la clé sélectionnée, le catalogue garde les images qui démarrent depuis elle. Le filtre « Toute la liste » montre aussi les autres, chacune avec sa raison et le bouton « Écrire quand même », qui écrit les octets tels quels : la clé peut ne pas démarrer. L'application Android a le même filtre.",
      },
      {
        kind: "text",
        text: "Le bouton « Catalogue » liste tous les systèmes. « Incognito » fait passer le trafic réseau de Bonk par Tor, dès que le navigateur Tor, Orbot ou le service tor est en marche.",
      },
    ],
  },
  {
    id: "command-line",
    title: "Écrire en ligne de commande",
    summary: "Trois commandes, de la clé vierge à la clé écrite.",
    blocks: [
      {
        kind: "text",
        text: "Listez les disques et notez l'identifiant stable du vôtre, écrit `<DISK>` ci-dessous.",
      },
      { kind: "command", value: "bonk disk list" },
      {
        kind: "text",
        text: "Cherchez une image dans le catalogue et notez son identifiant, écrit `<ID>` ci-dessous.",
      },
      { kind: "command", value: "bonk catalog list --search ubuntu" },
      {
        kind: "text",
        text: "`bonk catalog list --for <DISK>` garde les images qui démarrent depuis cette clé ; avec l'identifiant d'un graveur, celles qui se gravent sur son disque et y tiennent. `--anyway` écrit une image du catalogue qui ne démarre pas depuis une clé, ses octets tels quels.",
      },
      {
        kind: "text",
        text: "Écrivez-la. Le lien et l'empreinte viennent du catalogue signé.",
      },
      { kind: "command", value: "bonk disk write <DISK> --image <ID> --yes" },
      {
        kind: "text",
        text: "Sans `--yes`, Bonk n'écrit rien : il ne pose jamais de question, un script ne peut donc pas rester bloqué. `--dry-run` décrit ce qui serait fait, sans écrire.",
      },
      {
        kind: "text",
        text: "Un fichier ou une adresse https:// convient aussi ; le format est reconnu d'après le contenu : .img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk. `--entry` nomme l'image dans une archive .zip ou .7z qui en contient plusieurs. Donnez l'empreinte publiée avec `--sha256`, ou le fichier de sommes de l'éditeur avec `--sha256-file`.",
      },
      { kind: "command", value: "bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes" },
      {
        kind: "text",
        text: "Toutes les commandes et options sont dans la [référence des commandes](/commands/).",
      },
      {
        kind: "text",
        text: "Résultats JSON, codes de sortie et plusieurs clés à la fois sont sur la [page sur les scripts](/docs/automate/).",
      },
    ],
  },
  {
    id: "verify",
    title: "Vérifier une clé ou un disque",
    summary: "Relire après l'écriture, ou comparer plus tard.",
    blocks: [
      {
        kind: "text",
        text: "Après une écriture, Bonk relit la clé et la compare à l'image. Une clé Windows est toujours relue fichier par fichier ; pour les autres images, `--no-verify` saute la relecture.",
      },
      {
        kind: "text",
        text: "Pour comparer plus tard une clé à une image, sans rien écrire :",
      },
      { kind: "command", value: "bonk disk verify <DISK> ubuntu.iso" },
      {
        kind: "text",
        text: "Avec l'identifiant d'un lecteur optique, sous Linux et dans Termux, la même commande compare le disque : à un fichier, ou à la taille et au SHA-256 que le catalogue signé donne pour une image, sans la télécharger. L'image doit être publiée en fichier ISO.",
      },
      { kind: "command", value: "bonk disk verify <DRIVE> --image <ID>" },
      {
        kind: "text",
        text: "Un disque ou une clé qui diffère est signalé par E4002.",
      },
      {
        kind: "text",
        text: "Une image porte sa table de partitions de secours à sa propre fin, pas à celle d'une clé plus grande. Bonk la répare après l'écriture ; `bonk disk repair-gpt <DISK> --dry-run` dit si une clé en a besoin.",
      },
    ],
  },
  {
    id: "windows",
    title: "Images d'installation Windows",
    summary: "Extraites sur une clé qui démarre, ou refusées.",
    blocks: [
      {
        kind: "text",
        text: "Bonk analyse chaque image avant d'écrire. Une ISO Windows est extraite sur une clé dont l'ordinateur peut démarrer ; une image qui ne démarrerait pas depuis une clé est refusée.",
      },
      {
        kind: "text",
        text: "Dans la fenêtre, la case « Clé Windows : table MBR » donne une clé qui démarre en BIOS et en UEFI, jusqu'à 2 Tio ; décochée, la table est GPT et la clé démarre en UEFI seul. En ligne de commande, `--table` fait le même choix.",
      },
      {
        kind: "text",
        text: "Pour écrire les octets d'une image tels quels, sans ce contrôle, cochez « Écrire les octets tels quels » dans la fenêtre, ou donnez `--mode raw`.",
      },
    ],
  },
  {
    id: "hybrid",
    title: "Images réservées au DVD",
    summary: "Le mode hybride les fait démarrer depuis une clé, en UEFI.",
    blocks: [
      {
        kind: "text",
        text: "Certaines images ISO démarrent depuis un DVD et non depuis une clé. Bonk les écrit en mode hybride : l'image telle que publiée, puis un MBR qui nomme son image de démarrage EFI. La clé démarre en UEFI seulement. Les images du catalogue qui demandent ce mode le reçoivent sans option ; pour un fichier, demandez-le :",
      },
      { kind: "command", value: "bonk disk write <DISK> image.iso --mode hybrid --yes" },
      {
        kind: "text",
        text: "Une ISO sans image de démarrage EFI ne peut pas devenir hybride : elle est refusée, E3006.",
      },
    ],
  },
  {
    id: "vault",
    title: "Plusieurs systèmes sur une clé",
    summary: "Le coffre range des images ISO côte à côte et les démarre depuis un menu.",
    blocks: [
      {
        kind: "text",
        text: "Un coffre démarre en BIOS et en UEFI, Secure Boot désactivé. Sur un PC Windows chiffré par BitLocker, suspendez BitLocker avant de toucher à Secure Boot.",
      },
      {
        kind: "text",
        text: "Préparez la clé. Cela l'efface et crée une partition de données exFAT et une partition de démarrage EFI ; la table MBR par défaut démarre les clés jusqu'à 2 Tio, `--table gpt` est nécessaire au-delà.",
      },
      { kind: "command", value: "bonk vault init <DISK> --yes" },
      {
        kind: "text",
        text: "Ajoutez une ISO. Bonk vérifie que le menu sait la démarrer, la copie d'un seul tenant et la relit. `bonk disk info debian.iso` donne la famille d'une image ; `--image <ID>` la prend plutôt dans le catalogue.",
      },
      { kind: "command", value: "bonk vault add <DISK> debian.iso --yes" },
      { kind: "text", text: "`bonk vault list <DISK>` liste les images ISO du coffre." },
      { kind: "text", text: "`bonk vault remove <DISK> <NAME> --yes` en retire une." },
      {
        kind: "text",
        text: "`bonk vault update <DISK> --yes` remplace GRUB et le menu par ceux du catalogue quand ils diffèrent ; les images ISO restent.",
      },
    ],
  },
  {
    id: "format",
    title: "Rendre une clé aux fichiers",
    summary: "Redonner à la clé toute sa taille.",
    blocks: [
      {
        kind: "text",
        text: "Après une image système, une clé ne montre plus toute sa taille. `bonk format` lui donne une table de partitions, une partition et un système de fichiers : FAT32 jusqu'à 32 Gio, exFAT au-delà.",
      },
      { kind: "command", value: "bonk format <DISK> --label DATA --yes" },
      {
        kind: "text",
        text: "La [page sur les fichiers](/docs/reuse-usb/) dit pourquoi la clé paraît vide après une écriture, et donne la commande qui montre d'abord le plan.",
      },
    ],
  },
  burnFr,
  {
    id: "backup",
    title: "Copier une clé ou un disque dans un fichier",
    summary: "Une image brute, relue après la copie.",
    blocks: [
      {
        kind: "text",
        text: "`bonk backup` copie une clé entière dans un fichier image brut, aussi grand que la clé, puis relit ce fichier. Il n'écrit rien sur la clé et ne remplace jamais un fichier existant. Démontez d'abord la clé : un fichier modifié pendant la copie rend l'image incohérente.",
      },
      { kind: "command", value: "bonk backup <DISK> drive.img" },
      {
        kind: "text",
        text: "Avec l'identifiant d'un lecteur optique, sous Linux et dans Termux, il copie le disque :",
      },
      { kind: "command", value: "bonk backup <DRIVE> disc.iso" },
      {
        kind: "text",
        text: "`bonk hash disc.iso` donne les empreintes SHA-256, SHA-512, SHA-1 et MD5 d'un fichier, à comparer à celles que publie son éditeur. Une image compressée est hachée telle qu'elle est stockée.",
      },
    ],
  },
  {
    id: "safety",
    title: "Ce que Bonk refuse",
    summary: "Les règles qu'aucune option ne contourne, et celles qui en demandent une.",
    blocks: [
      {
        kind: "text",
        text: "Bonk n'écrit jamais sur le disque où tourne le système : le filtre de sécurité l'emporte toujours, `--force` compris. Un autre disque interne exige `--show-internal`, et l'avertissement est alors renforcé.",
      },
      {
        kind: "text",
        text: "Rien ne s'écrit sans confirmation : la fenêtre attend trois secondes, la ligne de commande exige `--yes`.",
      },
      {
        kind: "text",
        text: "Une image dont l'empreinte diffère de celle publiée est refusée avant de toucher à la clé, tout comme un catalogue sans signature valide, d'où qu'il vienne.",
      },
      {
        kind: "text",
        text: "Un proxy ou Tor qui ne répond pas arrête la connexion : Bonk ne passe jamais à côté.",
      },
    ],
  },
  {
    id: "network",
    title: "Proxy et Tor",
    summary: "Faire passer tout le trafic par un proxy ou par Tor.",
    blocks: [
      {
        kind: "text",
        text: "Bonk peut faire passer tout son trafic par un proxy : `socks5h://`, `http://` ou `https://`, avec un utilisateur et un mot de passe si besoin. Le proxy résout les noms : un proxy qui ne sort qu'en IPv6 fonctionne aussi. Si le proxy ne répond pas, Bonk s'arrête sur une erreur et rien ne part en direct.",
      },
      {
        kind: "text",
        text: "Dans la fenêtre ou l'application Android, ouvrez « Paramètres », puis « Relais proxy » : saisissez l'adresse, l'utilisateur et le mot de passe, « Tester », puis « Enregistrer ». « Mettre en pause » connecte en direct et garde l'adresse jusqu'à « Reprendre » ; « Retirer » l'oublie. Tant qu'« Incognito » utilise Tor, le proxy attend.",
      },
      {
        kind: "text",
        text: "En ligne de commande, enregistrez-le une fois. Bonk lit l'adresse sur l'entrée standard, jamais depuis un terminal : le mot de passe reste hors de l'historique du shell. Écrivez-la dans un fichier lisible par vous seul.",
      },
      { kind: "command", value: "bonk config set proxy < proxy.txt" },
      {
        kind: "text",
        text: "`--proxy` vaut pour une commande et la variable `BONK_PROXY` pour une session ; les deux passent avant le réglage enregistré, pause comprise. Pour se connecter en direct sans oublier le proxy :",
      },
      { kind: "command", value: "bonk config set network.proxy_paused true" },
      {
        kind: "text",
        text: "`bonk network check` affiche la route en service et joint le catalogue par elle ; `bonk config reset proxy` retire le proxy.",
      },
      {
        kind: "text",
        text: "Tor : « Incognito » utilise Tor dès qu'il tourne : le navigateur Tor ou le service tor dans la fenêtre, Orbot dans l'application Android. En ligne de commande, donnez Tor comme proxy, par exemple `socks5h://127.0.0.1:9050`.",
      },
    ],
  },
  {
    id: "systems",
    title: "Notes par système",
    summary: "Autorisations et réglages qui dépendent de l'ordinateur.",
    blocks: [
      {
        kind: "text",
        text: "Linux et Windows : écrire une clé demande une autorisation au système ; installer la ligne de commande seule ne demande pas de droits d'administrateur. Sous Linux, l'ordinateur ne se met pas en veille pendant une écriture, une gravure ou un ajout à un coffre.",
      },
      {
        kind: "text",
        text: "macOS : autorisez Bonk à accéder aux volumes amovibles quand le système le demande. Le .dmg contient l'application fenêtrée ; la ligne de commande vient de Homebrew ou du script d'installation.",
      },
      {
        kind: "text",
        text: "FreeBSD : Bonk s'installe en root par pkg, depuis le dépôt signé de Bonk. Écrire une clé se fait en ligne de commande, en root : lancez `bonk disk write` par doas ou sudo.",
      },
      {
        kind: "text",
        text: "Android : l'application Bonk écrit la clé ou grave le disque. Dans Termux, la ligne de commande fonctionne sans root, avec l'application Termux:API de la même source que Termux.",
      },
      {
        kind: "text",
        text: "Chromebook : dans l'environnement de développement Linux, activez d'abord la clé pour Linux (paramètres de ChromeOS, environnement de développement Linux, Gérer les périphériques USB). Une clé va à un seul environnement à la fois : pour l'application Android, partagez-la plutôt avec Google Play Store.",
      },
    ],
  },
  releaseFr,
  {
    id: "problems",
    title: "En cas de problème",
    summary: "Codes d'erreur, clé absente, rapports.",
    blocks: [
      {
        kind: "text",
        text: "Chaque erreur a un code : `bonk explain E1003` en explique un, `bonk explain` les liste tous.",
      },
      {
        kind: "text",
        text: "Une clé manque dans la liste : `bonk disk list --all` montre aussi les disques écartés, avec la raison.",
      },
      {
        kind: "text",
        text: "`bonk capabilities` dit ce que permet cet ordinateur, et pourquoi pas le reste.",
      },
      {
        kind: "text",
        text: "`bonk diagnose --output report.json` écrit un rapport d'assistance ; numéros de série et nom d'utilisateur sont masqués par défaut. Joignez-le à un ticket sur [GitHub](https://github.com/FantasmaGlad/Bonk/issues).",
      },
      {
        kind: "text",
        text: "Une faille de sécurité se signale en privé, jamais dans un ticket public : voir [security.bonk-os.app](https://security.bonk-os.app).",
      },
    ],
  },
];
