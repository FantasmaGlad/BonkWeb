import { guidesFr } from "./docs/fr";
import type { Dictionary } from "./en";
import { notesFr } from "./notes/fr";
import { systemsFr } from "./systems/fr";

export const fr: Dictionary = {
  titles: {
    home: "Écrire des clés USB et des disques amorçables | Bonk",
    marketplace: "Images Linux, BSD et Windows avec leur SHA-256 | Bonk",
    docs: "Écrire et vérifier une clé USB amorçable | Bonk",
    download: "Télécharger pour Linux, Windows, macOS, FreeBSD, Android | Bonk",
    releases: "Toutes les versions et leurs notes | Bonk",
    privacy: "Politique de confidentialité | Bonk",
    processor: (name) => `Télécharger pour processeurs ${name} | Bonk`,
    release: (version) => `Version ${version} : fichiers et empreintes | Bonk`,
    notFound: "Page introuvable | Bonk",
  },
  descriptions: {
    home: "Bonk écrit les images Linux, BSD et Windows sur clé USB, et les grave sur CD, DVD et BD sous Linux et Android, depuis les fichiers de chaque éditeur contrôlés par SHA-256. Licence MIT ; Linux, FreeBSD, Windows, macOS et Android.",
    marketplace: (systems: number, images: number) =>
      `Liens officiels et empreintes SHA-256 de ${images} images de ${systems} systèmes, relus chaque jour chez chaque éditeur.`,
    docs: "Écrire une clé amorçable ou graver un disque avec Bonk, dans la fenêtre ou en ligne de commande, vérifier le résultat, et que faire en cas de problème.",
    download: "Paquets de Bonk pour Linux, FreeBSD, Windows, macOS et Android, et ses commandes.",
    releases:
      "Toutes les versions publiées de Bonk, avec leurs fichiers pour Linux, FreeBSD, Windows, macOS et Android par processeur.",
    privacy:
      "Ni compte, ni télémétrie, ni publicité : ce qui reste sur l'appareil, les hôtes contactés, ce que les sites enregistrent et les mentions légales.",
    processor: (name, systems) =>
      `Bonk pour les processeurs ${name} : la fenêtre et la ligne de commande pour ${systems}.`,
    release: (version) =>
      `Fichiers de Bonk ${version} par système et par processeur, avec ses notes de version et ses empreintes.`,
  },
  breadcrumb: "Fil d'Ariane",
  skip: "Aller au contenu",
  nav: {
    label: "Bonk",
    systems: "Systèmes",
    docs: "Guide",
    download: "Téléchargement",
    downloadMore: " et commandes",
    releases: "Versions",
    gitlab: "Copie de secours sur GitLab",
    github: "Code source sur GitHub",
  },
  footer: {
    tagline: "Des clés USB et des disques amorçables.",
    label: "Plan du site",
    product: "Bonk",
    resources: "Ressources",
    project: "Projet",
    systems: "Systèmes",
    docs: "Guide",
    download: "Téléchargement",
    commands: "Commandes",
    versions: "Versions",
    source: "Code source",
    mirror: "Copie de secours sur GitLab",
    collaboration: "Documentation du projet",
    support: "Soutenir",
    discordBot: "Robot Discord",
    mirrorReleases: "copie de secours sur GitLab",
    releases: "Tous les fichiers et empreintes",
    allCommands: "Toutes les commandes",
    catalog: "Catalogue signé",
    packages: "Dépôts de paquets",
    security: "Signaler une faille",
    privacy: "Politique de confidentialité",
    policy: "Politique de sécurité",
  },
  common: {
    firstDrive:
      "Première clé ? Le [guide illustré](/docs/write-usb/) va du téléchargement au démarrage.",
    copy: "Copier",
    copied: "Copié",
    catalogFailed: "Le catalogue ne peut pas être lu pour le moment. Réessayez dans un instant.",
    loadFailed: "Cette partie de la page n'a pas pu être chargée. Rechargez la page.",
    stats: (systems, images) => `${systems} systèmes, ${images} images`,
    status: {
      shared:
        "Crostini voit une clé USB une fois celle-ci activée pour Linux dans les paramètres de ChromeOS (environnement de développement Linux, Gérer les périphériques USB).",
    },
  },
  home: {
    title: "Écrivez un système amorçable sur une clé USB.",
    lead: "Bonk fonctionne sous Linux, Windows, macOS, FreeBSD et Android. Il écrit les images Linux, BSD et Windows qui viennent directement de leurs éditeurs, et les grave sur CD, DVD et BD sous Linux et Android.",
    download: "Télécharger Bonk",
    downloads: "Téléchargements",
    downloadsTitle:
      "Téléchargements de tous les fichiers des versions publiées de Bonk, comptés chaque jour",
    version: "Version",
    versionTitle: "Dernière version de Bonk et son jour de publication",
    downloadFor: (system) => `Télécharger pour ${system}`,
    detected: "Détecté :",
    unknown: "Votre navigateur n'indique pas quel est cet ordinateur.",
    otherDevice: "Bonk fonctionne sur un ordinateur ou sous Android.",
    otherSystem: "Autre système",
    explore: "Explorer les systèmes",
    catalogTitle: "Le catalogue",
    catalogText:
      "Liens de téléchargement officiels et empreintes SHA-256, relus chaque jour chez chaque éditeur. Rien n'est hébergé ni modifié par Bonk.",
    recent: "Dernières sorties",
    seeAll: (systems) => `Voir les ${systems} systèmes`,
    chooseSystem: "Choisir un système",
  },
  market: {
    title: "Systèmes",
    intro:
      "Liens officiels et empreintes SHA-256, relus chaque jour chez chaque éditeur. Rien n'est hébergé ici.",
    search: "Rechercher",
    searchPlaceholder: "Ubuntu, Fedora, Windows…",
    hash: {
      label: "Trouver une image par son SHA-256",
      help: "Collez l'empreinte, ou sa ligne de SHA256SUMS.",
      known: "Dans le catalogue de Bonk, cette empreinte est celle de :",
      official: "Lien officiel de l'éditeur",
      view: "Voir cette image",
      unknown:
        "Cette empreinte n'est pas dans le catalogue de Bonk. Cela ne dit rien du fichier : ce peut être une autre version, un téléchargement incomplet ou un fichier modifié. Comparez l'empreinte à celle que donne l'éditeur.",
      invalid:
        "Ce n'est pas un SHA-256. Entrez une seule empreinte de 64 caractères : chiffres et lettres de a à f.",
      reading: "Le catalogue est en cours de lecture.",
      failed: "Le catalogue ne peut pas être lu : cette empreinte n'a pas été cherchée.",
    },
    images: {
      title: "SHA-256 de chaque image",
      older: "Versions en fin de vie et archives",
      noHash: "Le catalogue n'a pas de SHA-256 pour cette image.",
      copy: (image) => `Copier le SHA-256 de ${image}`,
    },
    categoriesLabel: "Catégories",
    allCategories: "Tous",
    liveNote:
      "Live : démarre depuis la clé pour essayer le système, puis l'installe si vous le voulez.",
    variants: "Variantes",
    chosen: "Variante choisie",
    groups: {
      desktop: "Avec bureau",
      choice: "Bureau choisi à l'installation",
      headless: "Sans bureau",
      unstated: "Bureau non précisé",
      boards: "Cartes ARM (carte SD)",
      vault: "Depuis un coffre Bonk",
      elsewhere: "Disque optique ou machine virtuelle seulement",
    },
    desktops: {
      gnome: "GNOME",
      kde: "KDE Plasma",
      xfce: "Xfce",
      cinnamon: "Cinnamon",
      mate: "MATE",
      lxqt: "LXQt",
      lxde: "LXDE",
      budgie: "Budgie",
      cosmic: "COSMIC",
      pantheon: "Pantheon",
      deepin: "DDE",
      enlightenment: "Enlightenment",
      i3: "i3",
      sway: "Sway",
      unity: "Unity",
      ukui: "UKUI",
      pixel: "Bureau Raspberry Pi",
      none: "Sans bureau",
      choice: "Bureau au choix",
    },
    desktopHints: {
      unity: "bureau historique d'Ubuntu",
      ukui: "bureau proche de Windows",
      gnome: "bureau complet",
      kde: "bureau complet",
      xfce: "bureau léger",
      lxqt: "bureau très léger",
      lxde: "bureau très léger",
      mate: "bureau classique et léger",
      cinnamon: "bureau classique",
      budgie: "bureau simple",
      none: "serveurs, ou système monté pièce par pièce",
      choice: "l'installateur en propose plusieurs",
    },
    kinds: {
      live: "live",
      installer: "installateur",
      netinst: "installateur réseau",
      preinstalled: "image prête à démarrer",
      rescue: "secours",
    },
    base: "Base",
    desktop: "Bureau",
    mediaLabel: "Support",
    media: { usb: "Clé USB", sd: "Carte SD", optical: "Disque optique ou machine virtuelle" },
    archives: "Archives",
    filtersLabel: "Matériel",
    arch: "Processeur",
    ram: "Mémoire disponible",
    drive: "Taille de clé",
    any: "Indifférent",
    driveChoice: (size) => `${size} Go`,
    specRam: (size) => `${size} de RAM`,
    specDrive: (size) => `clé de ${size} Go`,
    lts: "LTS",
    endOfLife: "fin de vie",
    noMatch: "Aucun système ne correspond à ces filtres.",
    ramUnstated: "Mémoire minimale non publiée par l'éditeur",
    clear: "Effacer les filtres",
    unknownSystem: "Ce système n'est pas dans le catalogue.",
    site: "Site de l'éditeur",
    ramSource: "Mémoire indiquée par l'éditeur :",
    notAffiliated: (owner: string) => `Sans lien avec ${owner}`,
    architecture: "Architecture",
    version: "Version",
    standard: "Standard",
    openInBonk: "Ouvrir dans Bonk",
    getBonk: "Obtenir d'abord Bonk",
    needsBonk: "Obtenir Bonk pour l'écrire",
    downloadImage: "Télécharger l'image",
    publisherPage: "Page de l'éditeur",
    verification: "Vérification",
    size: "Taille",
    bytes: (count) => `${count} octets`,
    command: "En ligne de commande",
    commandHint: (placeholder, command) =>
      `Remplacez ${placeholder} par un identifiant donné par ${command}.`,
    vaultHint: (command) =>
      `La clé doit déjà être un coffre : \`${command}\` en prépare un et efface la clé. Guide : [Plusieurs systèmes sur une clé](/docs/#vault).`,
    discHint:
      "La commande grave sous Linux et dans Termux ; l'application Android grave avec un graveur USB. Guide : [Graver un CD, un DVD ou un BD](/docs/#burn).",
    routes: {
      drive: "",
      hybrid:
        "Démarre en UEFI seulement, depuis une clé USB écrite en mode hybride. Bonk applique ce mode de lui-même à cette image ; un fichier téléchargé à part demande `--mode hybrid`.",
      vault:
        "Démarre depuis un coffre Bonk, une clé USB qui porte plusieurs images ISO ; écrite seule sur une clé, elle ne démarre pas.",
      disc: "Démarre depuis un CD, un DVD ou un BD, ou dans une machine virtuelle : ce fichier ne démarre pas depuis une clé USB.",
    },
    notes: notesFr,
    systems: systemsFr,
  },
  docs: {
    title: "Guide",
    intro:
      "De la clé ou du disque vierge au support écrit et relu, dans la fenêtre ou en ligne de commande.",
    contents: "Sommaire",
    pages: {
      groups: {
        first: "Premiers pas",
        need: "Selon le besoin",
        scripts: "Scripts et série",
      },
      items: {
        "write-usb": {
          title: "Créer une première clé USB amorçable",
          need: "D'une clé vide à un PC qui démarre dessus, avec une image par étape et sans commande.",
        },
        "reuse-usb": {
          title: "Rendre une clé aux fichiers",
          need: "Après une écriture, la clé paraît vide ou illisible : lui rendre toute sa taille.",
        },
        "windows-usb-linux-mac": {
          title: "Créer une clé Windows depuis Linux ou un Mac",
          need: "Installer Windows sur un PC quand l'ordinateur disponible ne le fait pas tourner.",
        },
        "bootable-usb-android": {
          title: "Créer une clé USB bootable depuis Android",
          need: "Écrire une clé depuis un téléphone ou une tablette, sans ordinateur et sans root.",
        },
        "multiboot-usb": {
          title: "Mettre plusieurs systèmes sur une clé USB",
          need: "Emporter plusieurs images ISO et en choisir une dans un menu au démarrage.",
        },
        "verify-iso": {
          title: "Vérifier une ISO avant de l'écrire",
          need: "Savoir qu'une image téléchargée est celle de l'éditeur : SHA-256, signature, et le contrôle que fait Bonk.",
        },
        automate: {
          title: "Écrire des clés USB par script, une ou plusieurs",
          need: "JSON, codes de sortie, empreintes imposées, essais à blanc, progression, et un script pour plusieurs clés.",
        },
      },
    },
    guides: guidesFr,
  },
  processors: {
    nav: "Processeurs",
    detected: "le vôtre",
    heading: (name) => `Bonk pour les processeurs ${name}`,
    names: {
      x86_64: "x86 64 bits (x86_64, AMD64)",
      aarch64: "ARM64 (AArch64)",
      i686: "x86 32 bits (i686, i386)",
      riscv64: "RISC-V (riscv64)",
    },
    notes: {
      x86_64: "",
      aarch64: "",
      i686: "Demande un processeur avec SSE2.",
      riscv64: "",
    },
    managers:
      "Les gestionnaires de paquets et le script d'installation choisissent eux-mêmes le processeur :",
  },
  releases: {
    title: "Versions",
    intro:
      "Toutes les versions publiées, avec les fichiers que leur page propose par système et par processeur.",
    all: "toutes les versions",
    latest: "dernière",
    files: (count) => `${count} fichiers à télécharger`,
    everyFile: (release) => `La [version publiée sur GitHub](${release}) porte tous les fichiers.`,
    notes: "Notes de version",
    neighbors: "Autres versions",
    older: "Plus ancienne",
    newer: "Plus récente",
  },
  install: {
    title: "Téléchargement et commandes",
    intro: (version, date) => `Bonk ${version}, publié le ${date}.`,
    sections: {
      apps: "Applications",
      terminal: "Gestionnaires de paquets",
      cli: "Ligne de commande seule",
      commands: "Commandes",
    },
    sectionTexts: {
      apps: "La fenêtre et la ligne de commande, pour Linux, FreeBSD, Windows, macOS et Android.",
      terminal: (managers) => `Dépôts ${managers}.`,
      cli: "Le même programme, sans fenêtre ni bibliothèque graphique.",
      commands: "D'une clé vierge à une clé écrite, puis les principales commandes.",
    },
    appsText:
      "Un seul programme : la fenêtre et la ligne de commande. Les deux gravent des disques sous Linux ; sous Android, l'application les grave avec un graveur USB.",
    anyDistribution: "Toute distribution",
    universal: "Universel",
    macHost: {
      intel: "Mac Intel, macOS 12 à 26",
      appleSilicon: "Mac Apple silicon, macOS 12+",
    },
    osNote: {
      linux: "",
      freebsd: "Écrire une clé se fait en ligne de commande, en root par doas ou sudo.",
      windows: "",
      macos:
        "Le .dmg contient l'application avec sa fenêtre ; la ligne de commande vient de Homebrew ou du script d'installation. Mac Intel : macOS 12 à 26, la dernière version qu'Apple leur destine.",
      android:
        "Pour les téléphones ARM64, et x86_64 pour les Chromebooks, avec un adaptateur USB, sans root.",
    },
    terminalText:
      "Le dépôt de votre gestionnaire de paquets installe Bonk et le tient à jour. Avec APT, DNF et Zypper, la logithèque le propose aussi. Les paquets Linux complètent la commande `bonk` dans bash, zsh et fish.",
    steps: { install: "Installer", update: "Mettre à jour", remove: "Retirer" },
    coming: "à venir",
    scriptText:
      "La même installation en une commande : le script vérifie la clé du dépôt, ajoute le dépôt, puis installe Bonk.",
    cliText:
      "Pour les serveurs et les scripts : toutes les commandes, sans fenêtre ni bibliothèque graphique. Elle s'installe à la place du programme complet, sous le même nom.",
    cliScript: "Script d'installation",
    cliScriptText:
      "Sans droits d'administrateur sous Linux, macOS et Windows. Relancez-le pour mettre à jour.",
    scriptRemove: {
      unix: "Pour désinstaller, supprimez le programme, puis la ligne `PATH` que le script a ajoutée à `~/.zshrc`, `~/.bashrc`, `~/.bash_profile` ou `~/.profile`.",
      windows:
        "Pour désinstaller, supprimez le dossier, puis retirez-le du `Path` de l'utilisateur.",
      termux: "Pour désinstaller, retirez le paquet, puis le dépôt de Bonk et sa clé.",
    },
    unix: "Linux, macOS",
    windows: "Windows (PowerShell)",
    termux: "Termux (Android)",
    termuxText:
      "Sans root, par termux-usb : l'application Termux:API vient de la même source que Termux (F-Droid ou GitHub). Le script ajoute le dépôt de Bonk à pkg, qui l'installe puis le met à jour (pkg install bonk, pkg upgrade).",
    cliPackages: "Paquet bonk-cli",
    cliSwitch: (swapping, removing) =>
      `bonk et bonk-cli installent la même commande. ${swapping} remplacent l'un par l'autre ; avec ${removing}, retirez l'autre d'abord.`,
    cliRemove:
      "Pour désinstaller le paquet, nommez `bonk-cli` dans les commandes de retrait des [gestionnaires de paquets](/install/#terminal) ; les lignes du dépôt et de la clé ne changent pas.",
    cliArchives: "Archives",
    commandsText:
      "`bonk` seul ouvre la fenêtre. Le même travail se fait depuis un terminal : les principales commandes sont ci-dessous, et la [référence des commandes](/commands/) les donne toutes, avec les codes d'erreur.",
    flowTitle: "D'une clé vierge à une clé écrite",
    commandsTitle: "Commandes",
    arguments: "Arguments",
    options: "Options",
    advanced: "Options avancées",
    global: "Options de toutes les commandes",
  },
  notFound: {
    title: "Page introuvable",
    lead: "Aucune page de ce site n'a cette adresse.",
    home: "Retour à l'accueil",
  },
};
