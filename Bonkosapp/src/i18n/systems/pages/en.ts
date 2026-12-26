import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesEn: SystemPagesText = {
  labels: {
    hashes: "SHA-256 of every image",
    older: "Versions past their support, and archives",
    noHash: "The catalog has no SHA-256 for this image.",
    choose: "Which image to take",
    verify: "Checking with the publisher's files",
    limits: "Limits",
  },
  systems: {
    ubuntu: {
      title: "Ubuntu ISO: SHA-256 and official links | Bonk",
      description:
        "SHA-256 of each Ubuntu ISO, desktop and server, LTS and interim, for x86_64, ARM64 and RISC-V, with Canonical's link and the command that writes it.",
      choose:
        "The desktop image starts a live system, then installs it. The server image installs a system without a graphical interface. An LTS release receives five years of standard security maintenance; an interim release receives nine months. The raspi images are for Raspberry Pi boards and go to an SD card.",
      verify:
        "Canonical places `SHA256SUMS` next to the images, and `SHA256SUMS.gpg`, its signature by the Ubuntu CD Image Automatic Signing Key. Canonical's page [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) gives the address of the key and the order of the checks.",
      limits:
        "Canonical asks for 6 GB of memory and 25 GB of disk for the desktop, 1.5 GB and 5 GB for the server. Its boot loader is signed for Secure Boot on x86_64 and ARM64. A version past its standard support stays in the list with its end date: it receives no more updates without Ubuntu Pro.",
    },
    debian: {
      title: "Debian ISO: netinst, live and DVD SHA-256 | Bonk",
      description:
        "SHA-256 of the Debian netinst, DVD and live images, current and previous releases, by processor, each with its link on cdimage.debian.org.",
      choose:
        "The netinst image holds the base system and downloads the rest during installation. The DVD image carries more packages, for a computer with a slow network. A live image starts a desktop from the drive (GNOME, KDE, Xfce, Cinnamon, MATE, LXQt or LXDE) and can install it; Debian publishes live images for x86_64 only.",
      verify:
        "Each folder of cdimage.debian.org holds `SHA256SUMS` and `SHA512SUMS`, with a signature in `SHA256SUMS.sign` and `SHA512SUMS.sign`. The signing keys and their fingerprints are on [Verifying authenticity of Debian images](https://www.debian.org/CD/verify), and in the Debian keyring.",
      limits:
        "Since Debian 13, no installer exists for 32-bit PCs: Debian 12 is the last one for i686, with long-term support until 2028-06-30. A text install needs 512 MB of memory. With Secure Boot turned on, some recent PCs refuse Debian until the Microsoft 3rd Party UEFI certificate is allowed in the firmware settings.",
    },
    arch: {
      title: "Arch Linux ISO: SHA-256 of the current image | Bonk",
      description:
        "SHA-256 of the current Arch Linux ISO for x86_64, its official link, its PGP signature and the exact Bonk command that writes it to a USB drive.",
      choose:
        "Arch Linux publishes one installation image, renewed every month, for x86_64. It starts a command line, from which the system is installed by hand with packages downloaded during the installation. An installed system updates itself with pacman: a new image is only useful for a new installation.",
      verify:
        "The [download page](https://archlinux.org/download/) gives the SHA-256 and the BLAKE2b hash, in `sha256sums.txt` and `b2sums.txt`, and a PGP signature in a `.sig` file next to the ISO. The signing key comes from the archlinux.org domain through WKD, with the `sq` or `gpg` command that the page shows.",
      limits:
        "The image does not support Secure Boot, which has to be turned off to start it and can be set up after the installation. The installation needs an Internet connection. Arch Linux runs from 512 MiB of memory, and its installation guide states that the live system needs more.",
    },
    fedora: {
      title: "Fedora ISO: SHA-256 of every edition | Bonk",
      description:
        "SHA-256 of Fedora Workstation, KDE, Server, IoT, the spins, the labs and the Atomic Desktops, for x86_64 and ARM64, with Fedora's own links.",
      choose:
        "Workstation has the GNOME desktop, KDE the Plasma desktop; both start live from the drive. The spins bring other desktops, the labs a set of software for one use. Silverblue, Kinoite and the other Atomic Desktops update as a whole. Server and the netinst images install without a live system. The disk images are for ARM boards.",
      verify:
        "Each image folder holds a `CHECKSUM` file that carries its own OpenPGP signature. The [Fedora security page](https://fedoraproject.org/security/) gives the keys, in `fedora.gpg`, and the `sq` or `gpgv` command that checks the signature before the hash is compared.",
      limits:
        "A Fedora release is maintained for about 13 months, and a new one comes about every six months. Fedora recommends 4 GB of memory and 40 GB of disk for most variants. Under Secure Boot, the kernel refuses a module that no trusted key signed, such as a graphics driver built on the computer.",
    },
    linuxmint: {
      title: "Linux Mint ISO: Cinnamon, MATE, Xfce SHA-256 | Bonk",
      description:
        "SHA-256 of the Linux Mint ISO files: Cinnamon, MATE, Xfce, HWE and Debian Edition, for each supported version, with the link and the command.",
      choose:
        "Cinnamon is the main edition, MATE is a classic desktop and Xfce the lightest of the three. An HWE or Edge image carries a newer kernel, for a computer too recent for the standard image. LMDE is built on Debian instead of Ubuntu. Each image starts live, then installs.",
      verify:
        "The mirrors hold `sha256sum.txt` and its signature `sha256sum.txt.gpg`. The signing key has the fingerprint 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09. The [Linux Mint installation guide](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) gives the steps on Linux, macOS and Windows.",
      limits:
        "The images are for 64-bit PCs: from version 20 on, no 32-bit image exists. Linux Mint asks for 2 GB of memory and 20 GB of disk. Version 21 is supported until April 2027, version 22 until April 2029 and version 27 until April 2031. If Secure Boot blocks the installed system, the guide turns it off.",
    },
    kali: {
      title: "Kali Linux ISO and ARM images: SHA-256 | Bonk",
      description:
        "SHA-256 of the Kali Linux installer, netinst, Purple and Raspberry Pi images, for x86_64 and ARM64, with the links of cdimage.kali.org.",
      choose:
        "Kali recommends the installer image: it holds the packages and installs without a network. The netinst image downloads them all during installation. Neither starts a live system. The Raspberry Pi and Pinebook images are ready to boot and go to an SD card. Kali is made for penetration testing, not as a first Linux system.",
      verify:
        "Next to the ISO files, `SHA256SUMS` is signed in `SHA256SUMS.gpg` by the key 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5. The page [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) shows how to import the key and check the file.",
      limits:
        "Secure Boot has to be turned off: the Kali kernel is not signed. The default Xfce desktop with its tools needs 2 GB of memory and 20 GB of disk; a system without a desktop starts from 128 MB. The live images are published by torrent, so the catalog does not list them.",
    },
    opensuse: {
      title: "openSUSE ISO: Tumbleweed and Leap SHA-256 | Bonk",
      description:
        "SHA-256 of the openSUSE Tumbleweed, Leap and MicroOS ISO files, offline and network installers, by processor, with the publisher's links.",
      choose:
        "Tumbleweed is a rolling release, updated continuously. Leap has fixed releases, supported for 24 months since Leap 16.0. The offline or DVD image holds most packages; the network image downloads the ones chosen, and needs a connection. MicroOS is a small system for containers, with a read-only root and atomic updates.",
      verify:
        "Each Tumbleweed ISO has a `.sha256` file and its signature `.sha256.asc`; those of Leap 16.0 are `.sha512` and `.sha512.asc`. For Leap 16.0, the SHA-256 above is computed from the file, whose SHA-512 matches the published one. The [download page](https://get.opensuse.org/tumbleweed/) links the checksum and the signature of each image.",
      limits:
        "openSUSE asks for 2 GB of memory and 40 GB of free disk. A Tumbleweed snapshot is replaced within days: the hash of an older file is no longer listed here, and the file itself leaves the server. The publisher advises against installing from its live images, which the catalog leaves out.",
    },
    raspios: {
      title: "Raspberry Pi OS images: SHA-256, Lite and desktop | Bonk",
      description:
        "SHA-256 of the 64-bit Raspberry Pi OS images, Lite and desktop, and of the desktop for PC, with the link of raspberrypi.com and the write command.",
      choose:
        "The desktop image suits a Raspberry Pi with a screen. Lite has a command line only, for a server or a board without a screen. Both are 64-bit, for the Raspberry Pi 3, 4 and 5. The x86_64 image is the same desktop for an ordinary PC; it starts from a USB drive.",
      verify:
        "On [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/), each image has its folder, with a `.sha256` file and a `.sig` signature. The hash is that of the compressed `.img.xz` file: compare it before unpacking. Bonk takes this file as it is and unpacks it while writing.",
      limits:
        "The original Raspberry Pi, the Raspberry Pi 2 and the first Zero need the 32-bit version, which this catalog does not list. Raspberry Pi recommends a card of 32 GB for the desktop and 8 GB for Lite, and less than 2 TB. The first start asks for a user name and a password. A new major version is installed anew, not updated in place.",
    },
    freebsd: {
      title: "FreeBSD ISO: disc1 and dvd1 SHA-256 | Bonk",
      description:
        "SHA-256 of the FreeBSD disc1 and dvd1 images for amd64, ARM64 and RISC-V, supported releases and archives, with the link and the exact command.",
      choose:
        "The disc1 image holds what installs FreeBSD without a network: the system, its source and the ports. The dvd1 image adds ready-made packages for a window manager and some applications. The installer runs in text mode. Two release branches are supported in parallel, each with its own images.",
      verify:
        "The release folder holds `CHECKSUM.SHA256` and `CHECKSUM.SHA512` files, one for each processor. The project also publishes them signed with PGP, on the signatures page of each release, for example [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/).",
      limits:
        "A release is supported until three months after the next one of the same branch, and a branch from FreeBSD 15 on for four years. The installation media needs 256 MiB of memory on amd64. RISC-V is a Tier 2 platform. The boot and memstick images of the publisher are not in the catalog.",
    },
    windows: {
      title: "Windows ISO: SHA-256 and Microsoft links | Bonk",
      description:
        "SHA-256 of the Windows 11, LTSC and Windows Server evaluation ISO files, Microsoft's page for the retail ISO, and the command that makes a USB drive.",
      choose:
        "The retail ISO of Windows 11 comes from Microsoft's page and takes a product key. The other files are evaluations: 90 days for Windows 11 Enterprise and LTSC, 180 days for Windows Server. Microsoft addresses them to IT professionals. The IoT LTSC evaluation also exists for ARM64.",
      verify:
        "Microsoft lists the SHA-256 of its retail ISO files by language on the [Windows 11 download page](https://www.microsoft.com/en-us/software-download/windows11), under Verify your download. For the evaluations, the hash above is computed from Microsoft's file. A retail ISO is written with its hash: `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`.",
      limits:
        "Windows 11 asks for a 64-bit processor, 4 GB of memory, 64 GB of storage, TPM 2.0 and a PC capable of Secure Boot. Bonk extracts the ISO to a drive that starts in BIOS and UEFI, up to 2 TiB, or in UEFI only with `--table gpt`. Once expired, the Windows 11 Enterprise evaluation shuts the PC down every hour. Support for Windows 10 ended on 2025-10-14.",
    },
    zorin: {
      title: "Zorin OS ISO: Core, Lite, Education SHA-256 | Bonk",
      description:
        "SHA-256 of the Zorin OS Core, Lite and Education ISO files, to compare with those of the publisher's help page, with the link and the write command.",
      choose:
        "Core is the free edition for everyday use. Education adds software for schools. Lite has the Xfce desktop, for an older computer; the publisher intends to stop it after Zorin OS 18. Pro is sold by the publisher and is not in the catalog. Each edition can be tried from the drive before the installation.",
      verify:
        "Zorin publishes the SHA-256 of its current ISO files on the help page [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/). The hash above is computed from the file of a mirror: compare it with that page.",
      limits:
        "Zorin OS needs a 64-bit Intel or AMD processor and 2 GB of memory, with 15 GB of disk for Core and 35 GB for Education. No image exists for ARM, Apple silicon included. Education needs a 16 GB drive. Zorin OS starts with Secure Boot on most computers; the publisher's help turns it off on the others. Zorin OS 18 is updated until June 2029 at least.",
    },
    manjaro: {
      title: "Manjaro ISO: KDE, GNOME and Xfce SHA-256 | Bonk",
      description:
        "SHA-256 of the Manjaro ISO files with KDE Plasma, GNOME or Xfce, and of the Manjaro ARM images, with their link and the command that writes them.",
      choose:
        "The three official x86_64 images differ by their desktop: KDE Plasma can be adjusted in depth, GNOME is modern and spare, Xfce is light. Each one starts live and installs with a graphical installer. The ARM images are ready to boot, on a Raspberry Pi 4 or a generic ARM64 board.",
      verify:
        "On the download server, each ISO has a `.sha256` file and a `.sig` signature at the same address: add the extension to the link above. The [Manjaro download page](https://manjaro.org/products/download/x86) leads to the current images. The ARM images come with a SHA-1 only; their SHA-256 above is computed from the file.",
      limits:
        "The Manjaro ARM images date from 2023, and no later one is published. Manjaro is a rolling release: an installed system follows its updates, and a new ISO serves a new installation. The x86_64 images do not start on an ARM computer. The community editions, such as Cinnamon, i3 and Sway, are not in the catalog.",
    },
    rockylinux: {
      title: "Rocky Linux ISO: minimal, DVD, boot SHA-256 | Bonk",
      description:
        "SHA-256 of the Rocky Linux minimal, DVD, boot and live ISO files, versions 8, 9 and 10, x86_64 and ARM64, with the Raspberry Pi images.",
      choose:
        "The minimal image installs a small server without a network. The DVD installs a server or a desktop without a network, and exceeds 10 GB. The boot image downloads what it installs. The live images start a desktop: Workstation is GNOME, KDE is Plasma. The Raspberry Pi and SBC images go to an SD card.",
      verify:
        "Each ISO folder holds a `CHECKSUM` file and its signature `CHECKSUM.asc`. Each major version has its own signing key: the fingerprints are on [GPG key info](https://rockylinux.org/resources/gpg-key-info).",
      limits:
        "On x86_64, Rocky Linux 10 needs an x86-64-v3 processor, Intel Haswell or AMD Excavator at least. The publisher asks for 2 GB of memory for a text install, and supports a version for ten years. The ARM64 minimal, DVD and boot ISO files do not start from a drive written alone: they go to a [Bonk vault](/docs/#vault), which starts with Secure Boot turned off.",
    },
    almalinux: {
      title: "AlmaLinux ISO: SHA-256 for x86_64, v2 and ARM64 | Bonk",
      description:
        "SHA-256 of the AlmaLinux 8, 9 and 10 ISO files, x86-64-v2 build and Raspberry Pi images included, with links to repo.almalinux.org.",
      choose:
        "The minimal image installs offline, the DVD holds nearly every package, and the boot image downloads what it installs. For version 10, take the x86-64-v2 image when the processor is older than x86-64-v3. The live images start GNOME, KDE, MATE or Xfce. A Raspberry Pi 3 needs an image whose file name holds mbr.",
      verify:
        "The `CHECKSUM` file of each ISO folder carries its own signature, and `gpg --verify CHECKSUM` checks it. The key of each version is on repo.almalinux.org, and the [installation guide](https://wiki.almalinux.org/documentation/installation-guide.html) gives the commands on Linux, macOS and Windows.",
      limits:
        "Security support ends on 2029-05-31 for version 8, 2032-05-31 for version 9 and 2035-05-31 for version 10. Software of other publishers built for version 10 may refuse an x86-64-v2 processor. AlmaLinux asks for 1.5 GB of memory. The ARM64 minimal, DVD and boot ISO files start from a [Bonk vault](/docs/#vault), not from a drive written alone.",
    },
    alpine: {
      title: "Alpine Linux ISO: standard, virt SHA-256 | Bonk",
      description:
        "SHA-256 of the Alpine Linux standard, extended and virt ISO files, for x86_64, ARM64 and RISC-V, with the link, the GPG key and the write command.",
      choose:
        "The standard image is enough to start, and downloads the rest. The extended image carries the common packages and the processor microcode, for a router or a server that runs from memory. The virt image has a smaller kernel, made for virtual machines. All three start a command line, where `setup-alpine` installs the system.",
      verify:
        "Each ISO has a `.sha256` file and a `.asc` signature. The [Alpine downloads page](https://alpinelinux.org/downloads/) gives the fingerprint of the key: 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A. Alpine advises to take both files from its own site rather than from a mirror.",
      limits:
        "Secure Boot has to be turned off for the installation; it can be set up afterwards. An installation from the ISO needs 320 MB of memory, and the installed system 128 MB. A branch is supported for about two years, its community packages until the next branch. Alpine is built on musl and BusyBox.",
    },
    nixos: {
      title: "NixOS ISO: graphical and minimal SHA-256 | Bonk",
      description:
        "SHA-256 of the NixOS graphical and minimal ISO files, x86_64 and ARM64, for each supported release, with the link of releases.nixos.org.",
      choose:
        "The graphical image starts a live desktop with a graphical installer, which offers several desktops. The minimal image is smaller and has a command line and rescue tools: the installation is written by hand in a configuration file. Both exist for x86_64 and ARM64.",
      verify:
        "The [NixOS download page](https://nixos.org/download/) links the SHA-256 of each image. The same file is at the address of the ISO followed by `.sha256`. The link above names one exact build, and the hash is that of this build: the latest link of the site moves to a newer one at each update of the channel.",
      limits:
        "The NixOS manual asks to turn Secure Boot off to start in UEFI. The ARM64 images have no USB boot of their own: Bonk writes them in [hybrid mode](/docs/#hybrid), and the drive starts in UEFI only. For a file downloaded apart: `bonk disk write <DISK> nixos.iso --mode hybrid --yes`.",
    },
    tails: {
      title: "Tails USB image: SHA-256 and official link | Bonk",
      description:
        "SHA-256 of the current Tails USB image, the link of tails.net, its OpenPGP signature, the hardware it needs and the command that writes the drive.",
      choose:
        "The catalog has the USB image, the file Tails makes for USB sticks. The ISO file of the publisher is for a DVD or a virtual machine. Take the current version: Tails is a live system that starts from the drive and installs nothing on the computer.",
      verify:
        "The [Tails download page](https://tails.net/install/download/) checks the file inside the browser, and gives an OpenPGP signature, a `.sig` file, with the Tails signing key. The page links an analysis of these methods. A hash proves that the file is the one listed, not who made it: the signature does.",
      limits:
        "Tails asks for a USB stick of 8 GB and 3 GB of memory, and an x86-64 processor. It does not run on Apple silicon, phones, tablets or a Raspberry Pi, and some Nvidia or AMD Radeon cards do not work. It starts with Secure Boot turned on. Writing the image over an existing Tails stick erases its Persistent Storage.",
    },
    bazzite: {
      title: "Bazzite ISO: SHA-256 for PC, NVIDIA and handheld | Bonk",
      description:
        "SHA-256 of the Bazzite ISO files: KDE or GNOME, NVIDIA, and Steam gaming mode for handhelds and the living room, with the publisher's links.",
      choose:
        "The KDE and GNOME images are for a desktop PC or a laptop with AMD or Intel graphics. The nvidia image, named nvidia-open by the publisher, is for GTX 16, RTX and later cards. The images with Steam gaming mode start straight into Steam, for a handheld or a PC by the TV, and need a Steam account.",
      verify:
        "Each ISO has a checksum file at its own address followed by `-CHECKSUM`, with its SHA-256. An image is replaced under the same name: a hash that differs may be that of another build. The [installation guide](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) shows how to compute the hash of the file.",
      limits:
        "Bazzite starts in UEFI only, and asks for 8 GB of memory, 64 GB on an SSD and a graphics card with Vulkan 1.3. With Secure Boot turned on, the Universal Blue key has to be enrolled at the first start, with the password `universalblue`. The images for GTX 900 and 10 cards are not in the catalog. The largest one needs a 16 GB drive.",
    },
    mxlinux: {
      title: "MX Linux ISO: Xfce, KDE, Fluxbox SHA-256 | Bonk",
      description:
        "SHA-256 of the MX Linux Xfce, Xfce AHS, KDE and Fluxbox ISO files, with the link, the signing key of each edition and the write command.",
      choose:
        "Xfce is the standard edition. The ahs image has the same desktop with newer firmware and graphics drivers, for recent hardware such as a 10th generation Intel processor or AMD Ryzen graphics. KDE Plasma is also built on ahs. Fluxbox is a window manager without a full desktop. All four start live and carry an installer.",
      verify:
        "Each ISO has a `.sha256` file, a signed copy `.sha256.asc` and a `.sig` signature. The key depends on the edition: 9B68A1E8B9B6375C for Xfce, 70938C780679EE98 for KDE, 409C71B3BCFDED0A for Fluxbox. The full fingerprints are on [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/).",
      limits:
        "The images are for 64-bit PCs. A signature checked against the key of another edition fails, although the file is good. The monthly snapshots of MX Linux are not in the catalog, and their hash is unknown here. The files are served by SourceForge, whose link leads to a mirror.",
    },
    centos: {
      title: "CentOS Stream ISO: SHA-256 of 9 and 10 | Bonk",
      description:
        "SHA-256 of the CentOS Stream 9 and 10 ISO files, DVD, boot and live, for x86_64 and ARM64, by date of build, with links to mirror.stream.centos.org.",
      choose:
        "Streams 9 and 10 are listed under the date of their build: the identifier of each image and its file name give the major version. The DVD holds the packages, the boot image downloads them. The live images, made by the Alternative Images group, start GNOME, KDE, Xfce, MATE or Cinnamon without installing.",
      verify:
        "The ISO folder holds a `SHA256SUM` file, and one for each image. The folder of the live images adds the signature `SHA256SUM.asc`, by the key of the AltImages group. The [CentOS keys page](https://www.centos.org/keys/) gives the keys of the project and of its groups.",
      limits:
        "CentOS Stream 9 ends on 2027-05-31 and CentOS Stream 10 on 2030-05-31. CentOS Stream comes just ahead of Red Hat Enterprise Linux; CentOS Linux 7 and 8 have ended and are not listed. A build is replaced by the next one: a hash that is no longer listed may be that of an earlier date. The DVD needs a 16 GB drive, or 32 GB for some.",
    },
  },
};
