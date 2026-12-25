export const systemsEs: Record<string, string> = {
  ubuntu:
    "Distribución de uso general de Canonical. Escritorio GNOME; variantes con KDE, Xfce y LXQt.",
  kubuntu: "Variante oficial de Ubuntu con el escritorio KDE Plasma.",
  xubuntu: "Variante oficial de Ubuntu con el escritorio ligero Xfce.",
  lubuntu: "Variante oficial de Ubuntu con el escritorio LXQt, para equipos modestos.",
  ubuntustudio: "Variante oficial de Ubuntu para trabajo creativo: audio, vídeo y gráficos.",
  "ubuntu-mate": "Variante oficial de Ubuntu con el escritorio clásico MATE.",
  "ubuntu-budgie": "Variante oficial de Ubuntu con el escritorio Budgie.",
  ubuntucinnamon: "Variante oficial de Ubuntu con el escritorio Cinnamon.",
  "ubuntu-unity": "Variante oficial de Ubuntu con el escritorio Unity.",
  ubuntukylin: "Variante oficial de Ubuntu para usuarios de China, con el escritorio UKUI.",
  edubuntu: "Variante oficial de Ubuntu para centros educativos, con software educativo.",
  bazzite:
    "Sistema basado en Fedora pensado para los juegos, con Steam listo; escritorio o modo de juego de Steam.",
  cachyos:
    "Distribución basada en Arch, optimizada para la velocidad, con una edición para consolas portátiles.",
  nobara: "Distribución basada en Fedora optimizada para juegos y retransmisiones.",
  lakka: "Consola de juegos retro basada en RetroArch, para un PC conectado al televisor.",
  libreelec: "Sistema mínimo que arranca directamente en el centro multimedia Kodi.",
  debian: "Distribución comunitaria, base de muchas otras. Instalador de red e imágenes live.",
  linuxmint: "Distribución de escritorio basada en Ubuntu. Cinnamon, MATE o Xfce.",
  popos: "Distribución basada en Ubuntu de System76, con una imagen para gráficos NVIDIA.",
  zorin: "Distribución de escritorio basada en Ubuntu, diseñada para quienes vienen de Windows.",
  tails: "Sistema live que envía las conexiones a través de Tor y no deja rastro en el equipo.",
  qubes:
    "Sistema centrado en la seguridad que aísla cada tarea en su propia máquina virtual, sobre Xen.",
  parrot: "Distribución basada en Debian para pruebas de seguridad y privacidad.",
  raspios: "Sistema basado en Debian para placas Raspberry Pi.",
  kali: "Distribución basada en Debian para pruebas de penetración.",
  fedora: "Distribución comunitaria patrocinada por Red Hat. Workstation (GNOME), KDE y Server.",
  "fedora-coreos": "Sistema de actualización automática para ejecutar contenedores, de Fedora.",
  bluefin:
    "Escritorio basado en imágenes, creado sobre Fedora Atomic, con GNOME y las actualizaciones aplicadas en bloque.",
  almalinux: "Distribución empresarial comunitaria, compatible con RHEL.",
  rockylinux: "Distribución empresarial comunitaria, compatible con RHEL.",
  arch: "Distribución de publicación continua, que se instala desde la línea de comandos.",
  artix: "Sistema basado en Arch sin systemd, con OpenRC, runit, s6 o dinit.",
  blackarch:
    "Distribución basada en Arch para pruebas de penetración; sus herramientas también se instalan en un sistema Arch existente.",
  caine:
    "Sistema live basado en Ubuntu para análisis forense digital, con las unidades en solo lectura.",
  turnkey:
    "Base de servidor basada en Debian, a partir de la cual TurnKey crea sus dispositivos listos para usar.",
  freedombox: "Servidor personal basado en Debian, para alojar sus propios servicios en casa.",
  vyos: "Router y cortafuegos basado en Debian, configurado desde su línea de comandos.",
  batocera: "Sistema de juegos retro que arranca directamente en un menú de emuladores.",
  recalbox:
    "Sistema de juegos retro para los juegos de consolas de sobremesa, portátiles, ordenadores y máquinas recreativas.",
  chimeraos:
    "Sistema de juegos que arranca directamente en Steam Big Picture, con actualizaciones automáticas en segundo plano.",
  chimera:
    "Sistema independiente con musl, un espacio de usuario básico de FreeBSD y el gestor de servicios dinit.",
  aerynos:
    "Distribución Linux independiente con sus propias herramientas de paquetes y actualizaciones atómicas que se pueden revertir.",
  porteus: "Sistema live pequeño y modular basado en Slackware.",
  minios: "Sistema live portátil basado en Debian que puede conservar sus cambios en la unidad.",
  slax: "Sistema portátil pequeño basado en Debian, con su propio escritorio, pensado para ejecutarse desde una unidad USB.",
  altlinux: "Distribución independiente basada en RPM, mantenida en Rusia, aquí con GNOME.",
  manjaro: "Distribución basada en Arch con instalador gráfico. KDE, GNOME o Xfce.",
  endeavouros: "Distribución basada en Arch con instalador gráfico.",
  opensuse: "Tumbleweed, de publicación continua, y Leap, con versiones fijas.",
  alpine: "Distribución pequeña basada en musl y BusyBox.",
  nixos: "Distribución configurada de forma declarativa con el gestor de paquetes Nix.",
  void: "Distribución independiente de publicación continua, con XBPS y runit.",
  gentoo: "Distribución basada en el código fuente. Imagen de instalación mínima.",
  proxmox: "Plataforma de virtualización basada en Debian, con KVM y LXC.",
  truenas: "Sistema de almacenamiento en red basado en ZFS.",
  "proxmox-backup":
    "Servidor de copias de seguridad para máquinas virtuales y contenedores de Proxmox, con deduplicación.",
  xcpng: "Plataforma de virtualización basada en el hipervisor Xen.",
  openwrt: "Sistema para routers y equipos de red, aquí para máquinas x86_64.",
  ipfire: "Sistema de cortafuegos y router, para máquinas x86_64 y ARM64.",
  talos: "Sistema mínimo dedicado a Kubernetes, gestionado mediante una API, sin shell.",
  yunohost:
    "Sistema basado en Debian para alojar servicios web en casa, gestionado desde una interfaz web.",
  freebsd: "Sistema operativo BSD para servidores, escritorios y uso embebido.",
  openbsd: "Sistema operativo BSD centrado en la seguridad y la corrección.",
  fuguita: "Sistema live basado en OpenBSD que arranca desde una unidad USB.",
  "glf-os":
    "Distribución para juegos de la comunidad francesa Gaming Linux FR, basada en NixOS y actualizada automáticamente.",
  kicksecure:
    "Sistema basado en Debian endurecido para la seguridad, del equipo de Whonix, con el escritorio LXQt.",
  armbian:
    "Sistema basado en Debian para placas ARM, aquí como imagen UEFI genérica sin escritorio.",
  dietpi:
    "Sistema ligero basado en Debian para Raspberry Pi y PC, con una herramienta para instalar software listo para usar.",
  homeassistant:
    "Sistema dedicado a la plataforma de domótica Home Assistant, gestionado desde una interfaz web.",
  openindiana:
    "Sistema Unix descendiente de OpenSolaris, basado en illumos, con ZFS y el escritorio MATE.",
  windows: "Imágenes de evaluación y de venta de Microsoft. Bonk prepara la unidad de instalación.",
  templeos: "Sistema operativo de afición de Terry A. Davis.",
  haiku: "Sistema de código abierto inspirado en BeOS.",
  omnios: "Sistema de servidor illumos, descendiente de OpenSolaris, con ZFS y zonas.",
  mxlinux: "Distribución de escritorio basada en Debian stable. Xfce, KDE Plasma o Fluxbox.",
  linuxlite: "Distribución basada en Ubuntu LTS con el escritorio Xfce, para principiantes.",
  kdeneon: "Imagen de KDE basada en Ubuntu LTS, con las últimas versiones de Plasma.",
  deepin: "Distribución de China con su propio escritorio, DDE.",
  solus:
    "Distribución independiente con una publicación continua cuidada. Budgie, GNOME, KDE Plasma o Xfce.",
  mageia:
    "Distribución comunitaria descendiente de Mandriva. Imágenes live de GNOME, KDE Plasma o Xfce, e instaladores.",
  openmandriva:
    "Distribución comunitaria descendiente de Mandriva: Rock con versiones fijas, ROME de publicación continua.",
  peppermint: "Distribución ligera con el escritorio Xfce, basada en Debian o en Devuan.",
  bodhi:
    "Distribución ligera basada en Ubuntu con el escritorio Moksha, derivado de Enlightenment.",
  q4os: "Distribución basada en Debian con KDE Plasma, o Trinity para equipos antiguos.",
  sparky: "Distribución basada en Debian. Xfce, KDE Plasma, LXQt, MATE o sin escritorio.",
  antix: "Distribución ligera basada en Debian, sin systemd, para PC muy antiguos.",
  trisquel: "Distribución basada en Ubuntu compuesta solo por software libre.",
  devuan: "Debian sin systemd. Imágenes live, instaladores y una imagen mínima.",
  tuxedo: "Distribución de TUXEDO Computers basada en Ubuntu, con KDE Plasma.",
  vanillaos: "Distribución inmutable basada en Debian, con el escritorio GNOME.",
  garuda: "Distribución basada en Arch con muchos escritorios y una edición para juegos.",
  ultramarine: "Distribución basada en Fedora. Budgie, GNOME, KDE Plasma o Xfce.",
  rhino:
    "Distribución basada en Ubuntu de publicación continua, con el escritorio Unicorn, sobre Xfce.",
  nitrux: "Distribución basada en Debian sin systemd, con una imagen para tarjetas NVIDIA.",
  slackware: "La distribución más antigua que sigue mantenida, se instala en modo texto.",
  puppy: "Distribución muy ligera que se ejecuta por completo desde la memoria.",
  centos: "Distribución de Red Hat anterior a RHEL: lo que será la próxima versión.",
  oraclelinux:
    "Distribución empresarial de Oracle, compatible con RHEL, con el núcleo UEK opcional.",
  openeuler: "Distribución empresarial de la OpenAtom Foundation, iniciada por Huawei.",
  netbsd: "Sistema operativo BSD diseñado para la portabilidad entre muchas arquitecturas.",
  ghostbsd: "Sistema operativo de escritorio basado en FreeBSD, con MATE o Xfce.",
  hellosystem:
    "Sistema de escritorio basado en FreeBSD centrado en la sencillez, pensado para recibir a quienes vienen de Mac.",
  dragonfly: "Sistema operativo BSD bifurcado de FreeBSD, con el sistema de archivos HAMMER2.",
  midnightbsd: "Sistema BSD derivado de FreeBSD, orientado al escritorio.",
  systemrescue:
    "Sistema live de reparación: particiones, copias de seguridad y recuperación de datos.",
  clonezilla: "Sistema live para clonar y respaldar discos y particiones.",
  gparted: "Sistema live para cambiar las particiones de un disco con GParted.",
  rescuezilla:
    "Sistema live gráfico para respaldar, restaurar y clonar discos, compatible con Clonezilla.",
  grml: "Sistema live basado en Debian para reparar desde la línea de comandos.",
  tribblix: "Sistema basado en illumos, descendiente de OpenSolaris.",
  tiny11: "Versión de Windows 11 reducida por NTDEV para equipos modestos.",
  tiny10: "Versión de Windows 10 reducida por NTDEV, con Defender y BitLocker conservados.",
  genode: "Sculpt OS, un sistema de uso general construido sobre el marco de componentes Genode.",
  atlasos:
    "Modificación de Windows para el rendimiento y la privacidad, aplicada a una instalación oficial.",
  revios:
    "Modificación de Windows para el rendimiento y la privacidad, aplicada a una instalación oficial.",
  "sergei-strelec":
    "Kit de rescate Windows PE: copias de seguridad, particiones, recuperación y diagnóstico.",
  nhvboot:
    "Kit de rescate Windows PE para reparación, copias de seguridad y recuperación de datos.",
  "hirens-bootcd":
    "Disco de rescate Windows PE con herramientas gratuitas para reparar un PC, recuperar datos y diagnosticar el hardware.",
  "acronis-true-image":
    "Software de copias de seguridad y de imágenes de disco; su medio de rescate restaura una copia.",
  "macrium-reflect":
    "Software de imágenes de disco y copias de seguridad; su medio de rescate restaura fuera de Windows.",
  "easeus-todo-backup":
    "Software de copias de seguridad y clonación de discos con medio de rescate de arranque.",
  "aomei-backupper":
    "Software de copias de seguridad, restauración y clonación de discos con medio de rescate de arranque.",
  diskgenius:
    "Gestor de particiones y herramienta de recuperación de datos con medio de rescate de arranque.",
  "r-drive-image": "Software de imágenes y clonación de discos con medio de rescate de arranque.",
  "active-boot-disk":
    "Kit de arranque para recuperar datos, gestionar discos y restablecer contraseñas.",
  "oo-diskimage":
    "Software de copias de seguridad e imágenes de disco con medio de rescate de arranque.",
  "hasleo-backup-suite":
    "Software gratuito de copias de seguridad, restauración y clonación de discos con medio de rescate de arranque.",
  "minitool-partition-wizard":
    "Gestor de particiones para cambiar el tamaño, mover, convertir y copiar particiones y discos.",
  memtest86:
    "Comprobador de memoria de PassMark, que se inicia por sí solo para buscar errores en la RAM.",
  "kaspersky-rescue-disk":
    "Antivirus de arranque gratuito que analiza un equipo sin iniciar su sistema.",
  rhel: "Red Hat Enterprise Linux, distribución comercial para servidores y estaciones de trabajo, por suscripción.",
  sles: "SUSE Linux Enterprise Server, distribución comercial para servidores, por suscripción.",
  fydeos: "Sistema basado en Chromium OS para PC, con aplicaciones de Android.",
  unraid:
    "Sistema NAS y de virtualización que se ejecuta desde una unidad USB, de pago tras una prueba.",
  "mikrotik-routeros": "Sistema operativo de routers de MikroTik, para máquinas x86 y ARM.",
};
