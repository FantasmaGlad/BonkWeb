import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesFr: SystemPagesText = {
  labels: {
    hashes: "SHA-256 de chaque image",
    older: "Versions en fin de vie et archives",
    noHash: "Le catalogue n'a pas de SHA-256 pour cette image.",
    choose: "Quelle image prendre",
    verify: "Vérifier avec les fichiers de l'éditeur",
    limits: "Limites",
  },
  systems: {
    ubuntu: {
      title: "ISO Ubuntu : SHA-256 et liens officiels | Bonk",
      description:
        "SHA-256 de chaque ISO Ubuntu, bureau et serveur, LTS et intermédiaire, pour x86_64, ARM64 et RISC-V, avec le lien de Canonical et la commande.",
      choose:
        "L'image desktop démarre un système live, puis l'installe. L'image server installe un système sans interface graphique. Une version LTS reçoit cinq ans de maintenance de sécurité standard, une version intermédiaire neuf mois. Les images raspi sont pour les cartes Raspberry Pi et vont sur une carte SD.",
      verify:
        "Canonical place `SHA256SUMS` à côté des images, et `SHA256SUMS.gpg`, sa signature par la clé Ubuntu CD Image Automatic Signing Key. La page de Canonical [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) donne l'adresse de la clé et l'ordre des contrôles.",
      limits:
        "Canonical demande 6 Go de mémoire et 25 Go de disque pour le bureau, 1,5 Go et 5 Go pour le serveur. Son chargeur de démarrage est signé pour Secure Boot sur x86_64 et ARM64. Une version dont le support standard est terminé reste dans la liste avec sa date de fin : elle ne reçoit plus de mises à jour sans Ubuntu Pro.",
    },
    debian: {
      title: "ISO Debian : SHA-256 netinst, live et DVD | Bonk",
      description:
        "SHA-256 des images Debian netinst, DVD et live, version actuelle et précédentes, par processeur, chacune avec son lien sur cdimage.debian.org.",
      choose:
        "L'image netinst contient le système de base et télécharge le reste pendant l'installation. L'image DVD porte plus de paquets, pour un ordinateur au réseau lent. Une image live démarre un bureau depuis la clé (GNOME, KDE, Xfce, Cinnamon, MATE, LXQt ou LXDE) et peut l'installer ; Debian n'en publie que pour x86_64.",
      verify:
        "Chaque dossier de cdimage.debian.org contient `SHA256SUMS` et `SHA512SUMS`, signés dans `SHA256SUMS.sign` et `SHA512SUMS.sign`. Les clés de signature et leurs empreintes sont sur la page [Verifying authenticity of Debian images](https://www.debian.org/CD/verify), et dans le trousseau de Debian.",
      limits:
        "Depuis Debian 13, aucun installateur n'existe pour les PC 32 bits : Debian 12 est la dernière pour i686, avec un support à long terme jusqu'au 2028-06-30. Une installation en mode texte demande 512 Mo de mémoire. Avec Secure Boot activé, certains PC récents refusent Debian tant que le certificat Microsoft 3rd Party UEFI n'est pas admis dans les réglages du micrologiciel.",
    },
    arch: {
      title: "ISO Arch Linux : SHA-256 de l'image actuelle | Bonk",
      description:
        "SHA-256 de l'ISO actuelle d'Arch Linux pour x86_64, son lien officiel, sa signature PGP et la commande Bonk exacte qui l'écrit sur une clé USB.",
      choose:
        "Arch Linux publie une seule image d'installation, renouvelée chaque mois, pour x86_64. Elle démarre une ligne de commande, d'où le système s'installe à la main avec des paquets téléchargés pendant l'installation. Un système installé se met à jour par pacman : une nouvelle image ne sert qu'à une nouvelle installation.",
      verify:
        "La [page de téléchargement](https://archlinux.org/download/) donne le SHA-256 et l'empreinte BLAKE2b, dans `sha256sums.txt` et `b2sums.txt`, et une signature PGP dans un fichier `.sig` à côté de l'ISO. La clé de signature vient du domaine archlinux.org par WKD, avec la commande `sq` ou `gpg` que montre la page.",
      limits:
        "L'image ne prend pas en charge Secure Boot, à désactiver pour la démarrer et à configurer si besoin après l'installation. L'installation demande une connexion à Internet. Arch Linux fonctionne à partir de 512 Mio de mémoire, et son guide d'installation précise que le système live en demande plus.",
    },
    fedora: {
      title: "ISO Fedora : SHA-256 de chaque édition | Bonk",
      description:
        "SHA-256 de Fedora Workstation, KDE, Server, IoT, des spins, des labs et des bureaux atomiques, pour x86_64 et ARM64, avec les liens de Fedora.",
      choose:
        "Workstation a le bureau GNOME, KDE le bureau Plasma ; les deux démarrent en live depuis la clé. Les spins apportent d'autres bureaux, les labs un ensemble de logiciels pour un usage. Silverblue, Kinoite et les autres bureaux atomiques se mettent à jour d'un bloc. Server et les images netinst s'installent sans système live. Les images disk sont pour les cartes ARM.",
      verify:
        "Chaque dossier d'images contient un fichier `CHECKSUM` qui porte sa propre signature OpenPGP. La [page de sécurité de Fedora](https://fedoraproject.org/security/) donne les clés, dans `fedora.gpg`, et la commande `sq` ou `gpgv` qui contrôle la signature avant de comparer l'empreinte.",
      limits:
        "Une version de Fedora est maintenue environ 13 mois, et une nouvelle paraît environ tous les six mois. Fedora recommande 4 Go de mémoire et 40 Go de disque pour la plupart des variantes. Sous Secure Boot, le noyau refuse un module qu'aucune clé de confiance n'a signé, comme un pilote graphique construit sur l'ordinateur.",
    },
    linuxmint: {
      title: "ISO Linux Mint : SHA-256 Cinnamon, MATE, Xfce | Bonk",
      description:
        "SHA-256 des ISO de Linux Mint : Cinnamon, MATE, Xfce, HWE et Debian Edition, pour chaque version prise en charge, avec le lien et la commande.",
      choose:
        "Cinnamon est l'édition principale, MATE un bureau classique et Xfce le plus léger des trois. Une image HWE ou Edge porte un noyau plus récent, pour un ordinateur trop neuf pour l'image standard. LMDE est construite sur Debian au lieu d'Ubuntu. Chaque image démarre en live, puis s'installe.",
      verify:
        "Les miroirs contiennent `sha256sum.txt` et sa signature `sha256sum.txt.gpg`. La clé de signature a pour empreinte 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09. Le [guide d'installation de Linux Mint](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) donne la marche à suivre sous Linux, macOS et Windows.",
      limits:
        "Les images sont pour les PC 64 bits : à partir de la version 20, aucune image 32 bits n'existe. Linux Mint demande 2 Go de mémoire et 20 Go de disque. La version 21 est prise en charge jusqu'en avril 2027, la 22 jusqu'en avril 2029 et la 27 jusqu'en avril 2031. Si Secure Boot bloque le système installé, le guide le désactive.",
    },
    kali: {
      title: "Images Kali Linux, ISO et ARM : SHA-256 | Bonk",
      description:
        "SHA-256 des images Kali Linux installer, netinst, Purple et Raspberry Pi, pour x86_64 et ARM64, avec les liens de cdimage.kali.org.",
      choose:
        "Kali recommande l'image installer : elle contient les paquets et s'installe sans réseau. L'image netinst les télécharge tous pendant l'installation. Aucune des deux ne démarre un système live. Les images Raspberry Pi et Pinebook sont prêtes à démarrer et vont sur une carte SD. Kali est fait pour les tests d'intrusion, pas pour un premier Linux.",
      verify:
        "À côté des ISO, `SHA256SUMS` est signé dans `SHA256SUMS.gpg` par la clé 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5. La page [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) montre comment importer la clé et contrôler le fichier.",
      limits:
        "Secure Boot doit être désactivé : le noyau de Kali n'est pas signé. Le bureau Xfce par défaut et ses outils demandent 2 Go de mémoire et 20 Go de disque ; un système sans bureau démarre à partir de 128 Mo. Les images live sont publiées par torrent, le catalogue ne les liste donc pas.",
    },
    opensuse: {
      title: "ISO openSUSE : SHA-256 Tumbleweed et Leap | Bonk",
      description:
        "SHA-256 des ISO openSUSE Tumbleweed, Leap et MicroOS, installateurs hors ligne et réseau, par processeur, avec les liens de l'éditeur.",
      choose:
        "Tumbleweed est une distribution continue, mise à jour en permanence. Leap a des versions fixes, prises en charge 24 mois depuis Leap 16.0. L'image offline ou DVD contient la plupart des paquets ; l'image réseau télécharge ceux qui sont choisis et demande une connexion. MicroOS est un petit système pour conteneurs, à racine en lecture seule et mises à jour atomiques.",
      verify:
        "Chaque ISO de Tumbleweed a un fichier `.sha256` et sa signature `.sha256.asc` ; celles de Leap 16.0 sont `.sha512` et `.sha512.asc`. Pour Leap 16.0, le SHA-256 ci-dessus est calculé sur le fichier, dont le SHA-512 est celui que l'éditeur publie. La [page de téléchargement](https://get.opensuse.org/tumbleweed/) mène à l'empreinte et à la signature de chaque image.",
      limits:
        "openSUSE demande 2 Go de mémoire et 40 Go de disque libre. Un instantané de Tumbleweed est remplacé en quelques jours : l'empreinte d'un fichier plus ancien n'est plus listée ici, et le fichier lui-même quitte le serveur. L'éditeur déconseille d'installer depuis ses images live, que le catalogue laisse de côté.",
    },
    raspios: {
      title: "Images Raspberry Pi OS : SHA-256, Lite et bureau | Bonk",
      description:
        "SHA-256 des images 64 bits de Raspberry Pi OS, Lite et bureau, et du bureau pour PC, avec le lien de raspberrypi.com et la commande d'écriture.",
      choose:
        "L'image desktop convient à un Raspberry Pi avec écran. Lite n'a qu'une ligne de commande, pour un serveur ou une carte sans écran. Les deux sont en 64 bits, pour les Raspberry Pi 3, 4 et 5. L'image x86_64 est le même bureau pour un PC ordinaire ; elle démarre depuis une clé USB.",
      verify:
        "Sur [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/), chaque image a son dossier, avec un fichier `.sha256` et une signature `.sig`. L'empreinte est celle du fichier compressé `.img.xz` : comparez-la avant de le décompresser. Bonk prend ce fichier tel quel et le décompresse en l'écrivant.",
      limits:
        "Le premier Raspberry Pi, le Raspberry Pi 2 et le premier Zero demandent la version 32 bits, absente de ce catalogue. Raspberry Pi recommande une carte de 32 Go pour le bureau et de 8 Go pour Lite, et de moins de 2 To. Le premier démarrage demande un nom d'utilisateur et un mot de passe. Une nouvelle version majeure se réinstalle, elle ne se met pas à jour sur place.",
    },
    freebsd: {
      title: "ISO FreeBSD : SHA-256 disc1 et dvd1 | Bonk",
      description:
        "SHA-256 des images FreeBSD disc1 et dvd1 pour amd64, ARM64 et RISC-V, versions prises en charge et archives, avec le lien et la commande exacte.",
      choose:
        "L'image disc1 contient de quoi installer FreeBSD sans réseau : le système, ses sources et les ports. L'image dvd1 ajoute des paquets prêts à l'emploi pour un gestionnaire de fenêtres et quelques applications. L'installateur est en mode texte. Deux branches sont prises en charge en parallèle, chacune avec ses images.",
      verify:
        "Le dossier de la version contient des fichiers `CHECKSUM.SHA256` et `CHECKSUM.SHA512`, un par processeur. Le projet les publie aussi signés par PGP, sur la page des signatures de chaque version, par exemple [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/).",
      limits:
        "Une version est prise en charge jusqu'à trois mois après la suivante de la même branche, et une branche quatre ans à partir de FreeBSD 15. Le support d'installation demande 256 Mio de mémoire sur amd64. RISC-V est une plateforme de niveau 2. Les images boot et memstick de l'éditeur ne sont pas dans le catalogue.",
    },
    windows: {
      title: "ISO Windows : SHA-256 et liens Microsoft | Bonk",
      description:
        "SHA-256 des ISO d'évaluation de Windows 11, LTSC et Windows Server, page de Microsoft pour l'ISO du commerce, et commande qui prépare une clé USB.",
      choose:
        "L'ISO du commerce de Windows 11 vient de la page de Microsoft et demande une clé de produit. Les autres fichiers sont des évaluations : 90 jours pour Windows 11 Enterprise et LTSC, 180 jours pour Windows Server. Microsoft les destine aux professionnels de l'informatique. L'évaluation IoT LTSC existe aussi pour ARM64.",
      verify:
        "Microsoft liste le SHA-256 de ses ISO du commerce par langue sur la [page de téléchargement de Windows 11](https://www.microsoft.com/en-us/software-download/windows11), sous Verify your download. Pour les évaluations, l'empreinte ci-dessus est calculée sur le fichier de Microsoft. Une ISO du commerce s'écrit avec son empreinte : `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`.",
      limits:
        "Windows 11 demande un processeur 64 bits, 4 Go de mémoire, 64 Go de stockage, un TPM 2.0 et un PC compatible Secure Boot. Bonk extrait l'ISO sur une clé qui démarre en BIOS et en UEFI, jusqu'à 2 Tio, ou en UEFI seulement avec `--table gpt`. Une fois expirée, l'évaluation de Windows 11 Enterprise éteint le PC toutes les heures. Le support de Windows 10 a pris fin le 2025-10-14.",
    },
    zorin: {
      title: "ISO Zorin OS : SHA-256 Core, Lite, Education | Bonk",
      description:
        "SHA-256 des ISO Zorin OS Core, Lite et Education, à comparer avec ceux de la page d'aide de l'éditeur, avec le lien et la commande d'écriture.",
      choose:
        "Core est l'édition gratuite pour l'usage quotidien. Education ajoute des logiciels pour les écoles. Lite a le bureau Xfce, pour un ordinateur plus ancien ; l'éditeur prévoit de l'arrêter après Zorin OS 18. Pro est vendue par l'éditeur et n'est pas dans le catalogue. Chaque édition s'essaie depuis la clé avant l'installation.",
      verify:
        "Zorin publie le SHA-256 de ses ISO actuelles sur la page d'aide [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/). L'empreinte ci-dessus est calculée sur le fichier d'un miroir : comparez-la avec cette page.",
      limits:
        "Zorin OS demande un processeur Intel ou AMD 64 bits et 2 Go de mémoire, avec 15 Go de disque pour Core et 35 Go pour Education. Aucune image n'existe pour ARM, puces Apple comprises. Education demande une clé de 16 Go. Zorin OS démarre avec Secure Boot sur la plupart des ordinateurs ; l'aide de l'éditeur le désactive sur les autres. Zorin OS 18 est mis à jour jusqu'en juin 2029 au moins.",
    },
    manjaro: {
      title: "ISO Manjaro : SHA-256 KDE, GNOME et Xfce | Bonk",
      description:
        "SHA-256 des ISO de Manjaro avec KDE Plasma, GNOME ou Xfce, et des images Manjaro ARM, avec leur lien et la commande qui les écrit sur une clé.",
      choose:
        "Les trois images x86_64 officielles diffèrent par leur bureau : KDE Plasma se règle en profondeur, GNOME est moderne et dépouillé, Xfce est léger. Chacune démarre en live et s'installe avec un installateur graphique. Les images ARM sont prêtes à démarrer, sur un Raspberry Pi 4 ou une carte ARM64 générique.",
      verify:
        "Sur le serveur de téléchargement, chaque ISO a un fichier `.sha256` et une signature `.sig` à la même adresse : ajoutez l'extension au lien ci-dessus. La [page de téléchargement de Manjaro](https://manjaro.org/products/download/x86) mène aux images actuelles. Les images ARM n'ont qu'un SHA-1 ; leur SHA-256 ci-dessus est calculé sur le fichier.",
      limits:
        "Les images Manjaro ARM datent de 2023, et aucune plus récente n'est publiée. Manjaro est une distribution continue : un système installé suit ses mises à jour, et une nouvelle ISO sert à une nouvelle installation. Les images x86_64 ne démarrent pas sur un ordinateur ARM. Les éditions communautaires, comme Cinnamon, i3 et Sway, ne sont pas dans le catalogue.",
    },
    rockylinux: {
      title: "ISO Rocky Linux : SHA-256 minimal, DVD, boot | Bonk",
      description:
        "SHA-256 des ISO Rocky Linux minimal, DVD, boot et live, versions 8, 9 et 10, x86_64 et ARM64, avec les images pour Raspberry Pi.",
      choose:
        "L'image minimal installe un petit serveur et ne demande pas de réseau. Le DVD installe un serveur ou un bureau, hors ligne lui aussi, et dépasse 10 Go. L'image boot télécharge ce qu'elle installe. Les images live démarrent un bureau : Workstation est GNOME, KDE est Plasma. Les images Raspberry Pi et SBC vont sur une carte SD.",
      verify:
        "Chaque dossier d'ISO contient un fichier `CHECKSUM` et sa signature `CHECKSUM.asc`. Chaque version majeure a sa propre clé de signature : les empreintes sont sur la page [GPG key info](https://rockylinux.org/resources/gpg-key-info).",
      limits:
        "Sur x86_64, Rocky Linux 10 demande un processeur x86-64-v3, Intel Haswell ou AMD Excavator au moins. L'éditeur demande 2 Go de mémoire pour une installation en mode texte, et prend en charge une version dix ans. Les ISO ARM64 minimal, DVD et boot ne démarrent pas d'une clé où elles sont écrites seules : elles vont dans un [coffre Bonk](/docs/#vault), qui démarre avec Secure Boot désactivé.",
    },
    almalinux: {
      title: "ISO AlmaLinux : SHA-256 x86_64, v2 et ARM64 | Bonk",
      description:
        "SHA-256 des ISO AlmaLinux 8, 9 et 10, version x86-64-v2 et images Raspberry Pi comprises, avec les liens de repo.almalinux.org.",
      choose:
        "L'image minimal s'installe hors ligne, le DVD contient presque tous les paquets, et l'image boot télécharge ce qu'elle installe. Pour la version 10, prenez l'image x86-64-v2 si le processeur est antérieur à x86-64-v3. Les images live démarrent GNOME, KDE, MATE ou Xfce. Un Raspberry Pi 3 demande une image dont le nom de fichier contient mbr.",
      verify:
        "Le fichier `CHECKSUM` de chaque dossier d'ISO porte sa propre signature, que `gpg --verify CHECKSUM` contrôle. La clé de chaque version est sur repo.almalinux.org, et le [guide d'installation](https://wiki.almalinux.org/documentation/installation-guide.html) donne les commandes sous Linux, macOS et Windows.",
      limits:
        "Le support de sécurité prend fin le 2029-05-31 pour la version 8, le 2032-05-31 pour la 9 et le 2035-05-31 pour la 10. Un logiciel d'un autre éditeur construit pour la version 10 peut refuser un processeur x86-64-v2. AlmaLinux demande 1,5 Go de mémoire. Les ISO ARM64 minimal, DVD et boot démarrent d'un [coffre Bonk](/docs/#vault), pas d'une clé où elles sont écrites seules.",
    },
    alpine: {
      title: "ISO Alpine Linux : SHA-256 standard et virt | Bonk",
      description:
        "SHA-256 des ISO Alpine Linux standard, extended et virt, pour x86_64, ARM64 et RISC-V, avec le lien, la clé GPG et la commande d'écriture.",
      choose:
        "L'image standard suffit pour commencer et télécharge le reste. L'image extended porte les paquets courants et le microcode des processeurs, pour un routeur ou un serveur qui tourne en mémoire. L'image virt a un noyau réduit, fait pour les machines virtuelles. Toutes trois démarrent une ligne de commande, où `setup-alpine` installe le système.",
      verify:
        "Chaque ISO a un fichier `.sha256` et une signature `.asc`. La [page de téléchargement d'Alpine](https://alpinelinux.org/downloads/) donne l'empreinte de la clé : 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A. Alpine conseille de prendre ces deux fichiers sur son propre site plutôt que sur un miroir.",
      limits:
        "Secure Boot doit être désactivé pour l'installation ; il peut être configuré ensuite. Une installation depuis l'ISO demande 320 Mo de mémoire, le système installé 128 Mo. Une branche est prise en charge environ deux ans, ses paquets communautaires jusqu'à la branche suivante. Alpine est construite sur musl et BusyBox.",
    },
    nixos: {
      title: "ISO NixOS : SHA-256 graphique et minimale | Bonk",
      description:
        "SHA-256 des ISO NixOS graphique et minimale, x86_64 et ARM64, pour chaque version prise en charge, avec le lien de releases.nixos.org.",
      choose:
        "L'image graphical démarre un bureau live avec un installateur graphique, qui propose plusieurs bureaux. L'image minimal est plus petite, avec une ligne de commande et des outils de dépannage : l'installation s'écrit à la main dans un fichier de configuration. Les deux existent pour x86_64 et ARM64.",
      verify:
        "La [page de téléchargement de NixOS](https://nixos.org/download/) mène au SHA-256 de chaque image. Le même fichier est à l'adresse de l'ISO suivie de `.sha256`. Le lien ci-dessus nomme une construction exacte, et l'empreinte est la sienne : le lien le plus récent du site passe à une autre à chaque mise à jour du canal.",
      limits:
        "Le manuel de NixOS demande de désactiver Secure Boot pour démarrer en UEFI. Les images ARM64 n'ont pas de démarrage USB propre : Bonk les écrit en [mode hybride](/docs/#hybrid), et la clé démarre en UEFI seulement. Pour un fichier téléchargé à part : `bonk disk write <DISK> nixos.iso --mode hybrid --yes`.",
    },
    tails: {
      title: "Image USB de Tails : SHA-256 et lien officiel | Bonk",
      description:
        "SHA-256 de l'image USB actuelle de Tails, le lien de tails.net, sa signature OpenPGP, le matériel demandé et la commande qui écrit la clé.",
      choose:
        "Le catalogue a l'image USB, le fichier que Tails destine aux clés. Le fichier ISO de l'éditeur est pour un DVD ou une machine virtuelle. Prenez la version actuelle : Tails est un système live qui démarre depuis la clé et n'installe rien sur l'ordinateur.",
      verify:
        "La [page de téléchargement de Tails](https://tails.net/install/download/) contrôle le fichier dans le navigateur, et donne une signature OpenPGP, un fichier `.sig`, avec la clé de signature de Tails. La page mène à une analyse de ces méthodes. Une empreinte prouve que le fichier est celui de la liste, pas qui l'a fait : la signature, si.",
      limits:
        "Tails demande une clé USB de 8 Go, 3 Go de mémoire et un processeur x86-64. Il ne fonctionne pas sur puce Apple, téléphone, tablette ni Raspberry Pi, et certaines cartes Nvidia ou AMD Radeon ne marchent pas. Il démarre avec Secure Boot activé. Écrire l'image sur une clé Tails existante efface son stockage persistant.",
    },
    bazzite: {
      title: "ISO Bazzite : SHA-256 PC, NVIDIA et console | Bonk",
      description:
        "SHA-256 des ISO de Bazzite : KDE ou GNOME, NVIDIA, et mode de jeu Steam pour consoles portables et salon, avec les liens de l'éditeur.",
      choose:
        "Les images KDE et GNOME sont pour un PC de bureau ou portable à carte graphique AMD ou Intel. L'image nvidia, nommée nvidia-open par l'éditeur, est pour les cartes GTX 16, RTX et suivantes. Les images avec mode de jeu Steam démarrent droit dans Steam, pour une console portable ou un PC près de la télévision, et demandent un compte Steam.",
      verify:
        "Chaque ISO a un fichier d'empreinte à sa propre adresse suivie de `-CHECKSUM`, avec son SHA-256. Une image est remplacée sous le même nom : une empreinte différente peut être celle d'une autre construction. Le [guide d'installation](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) montre comment calculer l'empreinte du fichier.",
      limits:
        "Bazzite démarre en UEFI seulement, et demande 8 Go de mémoire, 64 Go sur un SSD et une carte graphique compatible Vulkan 1.3. Avec Secure Boot activé, la clé d'Universal Blue est à enregistrer au premier démarrage, avec le mot de passe `universalblue`. Les images pour cartes GTX 900 et 10 ne sont pas dans le catalogue. La plus grosse demande une clé de 16 Go.",
    },
    mxlinux: {
      title: "ISO MX Linux : SHA-256 Xfce, KDE, Fluxbox | Bonk",
      description:
        "SHA-256 des ISO MX Linux Xfce, Xfce AHS, KDE et Fluxbox, avec le lien, la clé de signature de chaque édition et la commande d'écriture.",
      choose:
        "Xfce est l'édition standard. L'image ahs a le même bureau avec des micrologiciels et des pilotes graphiques plus récents, pour un matériel récent comme un processeur Intel de 10e génération ou un AMD Ryzen avec graphiques. KDE Plasma est aussi construite sur ahs. Fluxbox est un gestionnaire de fenêtres sans bureau complet. Les quatre démarrent en live et portent un installateur.",
      verify:
        "Chaque ISO a un fichier `.sha256`, une copie signée `.sha256.asc` et une signature `.sig`. La clé dépend de l'édition : 9B68A1E8B9B6375C pour Xfce, 70938C780679EE98 pour KDE, 409C71B3BCFDED0A pour Fluxbox. Les empreintes entières sont sur la page [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/).",
      limits:
        "Les images sont pour les PC 64 bits. Une signature contrôlée avec la clé d'une autre édition échoue, même si le fichier est bon. Les instantanés mensuels de MX Linux ne sont pas dans le catalogue, et leur empreinte est inconnue ici. Les fichiers sont servis par SourceForge, dont le lien mène à un miroir.",
    },
    centos: {
      title: "ISO CentOS Stream : SHA-256 de 9 et 10 | Bonk",
      description:
        "SHA-256 des ISO CentOS Stream 9 et 10, DVD, boot et live, pour x86_64 et ARM64, par date de construction, avec les liens de mirror.stream.centos.org.",
      choose:
        "Les versions 9 et 10 sont listées sous la date de leur construction : l'identifiant de chaque image et son nom de fichier donnent la version majeure. Le DVD contient les paquets, l'image boot les télécharge. Les images live, faites par le groupe Alternative Images, démarrent GNOME, KDE, Xfce, MATE ou Cinnamon sans rien installer.",
      verify:
        "Le dossier des ISO contient un fichier `SHA256SUM`, et un par image. Le dossier des images live ajoute la signature `SHA256SUM.asc`, par la clé du groupe AltImages. La [page des clés de CentOS](https://www.centos.org/keys/) donne les clés du projet et de ses groupes.",
      limits:
        "CentOS Stream 9 prend fin le 2027-05-31 et CentOS Stream 10 le 2030-05-31. CentOS Stream précède de peu Red Hat Enterprise Linux ; CentOS Linux 7 et 8 sont terminés et ne sont pas listés. Une construction est remplacée par la suivante : une empreinte absente de la liste peut être celle d'une date antérieure. Le DVD demande une clé de 16 Go, parfois de 32 Go.",
    },
  },
};
