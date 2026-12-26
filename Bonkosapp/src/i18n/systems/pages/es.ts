import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesEs: SystemPagesText = {
  labels: {
    hashes: "SHA-256 de cada imagen",
    older: "Versiones sin soporte y versiones archivadas",
    noHash: "El catálogo no tiene SHA-256 para esta imagen.",
    choose: "Qué imagen elegir",
    verify: "Comprobar con los archivos del editor",
    limits: "Límites",
  },
  systems: {
    ubuntu: {
      title: "ISO de Ubuntu: SHA-256 y enlaces oficiales | Bonk",
      description:
        "SHA-256 de cada ISO de Ubuntu, escritorio y servidor, LTS e intermedia, para x86_64, ARM64 y RISC-V, con el enlace de Canonical y el comando que la escribe.",
      choose:
        "La imagen desktop arranca un sistema live y luego lo instala. La imagen server instala un sistema sin interfaz gráfica. Una versión LTS recibe cinco años de mantenimiento de seguridad estándar; una versión intermedia, nueve meses. Las imágenes raspi son para las placas Raspberry Pi y se escriben en una tarjeta SD.",
      verify:
        "Canonical coloca `SHA256SUMS` junto a las imágenes, y `SHA256SUMS.gpg`, su firma con la clave Ubuntu CD Image Automatic Signing Key. La página de Canonical [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) da la dirección de la clave y el orden de las comprobaciones.",
      limits:
        "Canonical pide 6 GB de memoria y 25 GB de disco para el escritorio, 1,5 GB y 5 GB para el servidor. Su cargador de arranque está firmado para Secure Boot en x86_64 y ARM64. Una versión cuyo soporte estándar ha terminado sigue en la lista con su fecha de fin: ya no recibe actualizaciones sin Ubuntu Pro.",
    },
    debian: {
      title: "ISO de Debian: SHA-256 de netinst, live y DVD | Bonk",
      description:
        "SHA-256 de las imágenes Debian netinst, DVD y live, versión actual y anteriores, por procesador, cada una con su enlace en cdimage.debian.org.",
      choose:
        "La imagen netinst contiene el sistema base y descarga el resto durante la instalación. La imagen DVD trae más paquetes, para un equipo con red lenta. Una imagen live arranca un escritorio desde la unidad (GNOME, KDE, Xfce, Cinnamon, MATE, LXQt o LXDE) y puede instalarlo; Debian publica imágenes live solo para x86_64.",
      verify:
        "Cada carpeta de cdimage.debian.org contiene `SHA256SUMS` y `SHA512SUMS`, con una firma en `SHA256SUMS.sign` y `SHA512SUMS.sign`. Las claves de firma y sus huellas están en [Verifying authenticity of Debian images](https://www.debian.org/CD/verify), y en el llavero de Debian.",
      limits:
        "Desde Debian 13 no existe instalador para los PC de 32 bits: Debian 12 es la última versión para i686, con soporte a largo plazo hasta el 2028-06-30. Una instalación en modo texto necesita 512 MB de memoria. Con Secure Boot activado, algunos PC recientes rechazan Debian hasta que el certificado Microsoft 3rd Party UEFI se permita en los ajustes del firmware.",
    },
    arch: {
      title: "ISO de Arch Linux: SHA-256 de la imagen actual | Bonk",
      description:
        "SHA-256 de la ISO actual de Arch Linux para x86_64, su enlace oficial, su firma PGP y el comando exacto de Bonk que la escribe en una unidad USB.",
      choose:
        "Arch Linux publica una sola imagen de instalación, renovada cada mes, para x86_64. Arranca una línea de comandos, desde la que el sistema se instala a mano con paquetes descargados durante la instalación. Un sistema instalado se actualiza con pacman: una imagen nueva solo sirve para una instalación nueva.",
      verify:
        "La [página de descargas](https://archlinux.org/download/) da el SHA-256 y el hash BLAKE2b, en `sha256sums.txt` y `b2sums.txt`, y una firma PGP en un archivo `.sig` junto a la ISO. La clave de firma se obtiene del dominio archlinux.org mediante WKD, con el comando `sq` o `gpg` que muestra la página.",
      limits:
        "La imagen no admite Secure Boot, que hay que desactivar para arrancarla y que puede configurarse después de la instalación. La instalación necesita conexión a Internet. Arch Linux funciona a partir de 512 MiB de memoria, y su guía de instalación indica que el sistema live necesita más.",
    },
    fedora: {
      title: "ISO de Fedora: SHA-256 de cada edición | Bonk",
      description:
        "SHA-256 de Fedora Workstation, KDE, Server, IoT, los spins, los labs y los Atomic Desktops, para x86_64 y ARM64, con los enlaces propios de Fedora.",
      choose:
        "Workstation tiene el escritorio GNOME y KDE el escritorio Plasma; ambos arrancan en modo live desde la unidad. Los spins traen otros escritorios, los labs un conjunto de programas para un uso concreto. Silverblue, Kinoite y los demás Atomic Desktops se actualizan en bloque. Server y las imágenes netinst se instalan sin sistema live. Las imágenes de disco son para placas ARM.",
      verify:
        "Cada carpeta de imágenes contiene un archivo `CHECKSUM` que lleva su propia firma OpenPGP. La [página de seguridad de Fedora](https://fedoraproject.org/security/) da las claves, en `fedora.gpg`, y el comando `sq` o `gpgv` que comprueba la firma antes de comparar el hash.",
      limits:
        "Una versión de Fedora recibe mantenimiento durante unos 13 meses, y sale una nueva aproximadamente cada seis meses. Fedora recomienda 4 GB de memoria y 40 GB de disco para la mayoría de las variantes. Con Secure Boot, el núcleo rechaza un módulo que ninguna clave de confianza ha firmado, como un controlador gráfico compilado en el equipo.",
    },
    linuxmint: {
      title: "ISO de Linux Mint: SHA-256 de Cinnamon, MATE y Xfce | Bonk",
      description:
        "SHA-256 de los archivos ISO de Linux Mint: Cinnamon, MATE, Xfce, HWE y Debian Edition, para cada versión con soporte, con el enlace y el comando.",
      choose:
        "Cinnamon es la edición principal, MATE es un escritorio clásico y Xfce el más ligero de los tres. Una imagen HWE o Edge trae un núcleo más reciente, para un equipo demasiado nuevo para la imagen estándar. LMDE está basada en Debian en lugar de Ubuntu. Cada imagen arranca en modo live y luego se instala.",
      verify:
        "Los espejos contienen `sha256sum.txt` y su firma `sha256sum.txt.gpg`. La clave de firma tiene la huella 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09. La [guía de instalación de Linux Mint](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) detalla los pasos en Linux, macOS y Windows.",
      limits:
        "Las imágenes son para PC de 64 bits: desde la versión 20 no existe ninguna imagen de 32 bits. Linux Mint pide 2 GB de memoria y 20 GB de disco. La versión 21 tiene soporte hasta abril de 2027, la 22 hasta abril de 2029 y la 27 hasta abril de 2031. Si Secure Boot bloquea el sistema instalado, la guía indica que se desactive.",
    },
    kali: {
      title: "ISO de Kali Linux e imágenes ARM: SHA-256 | Bonk",
      description:
        "SHA-256 de las imágenes installer, netinst, Purple y Raspberry Pi de Kali Linux, para x86_64 y ARM64, con los enlaces de cdimage.kali.org.",
      choose:
        "Kali recomienda la imagen installer: contiene los paquetes y se instala sin red. La imagen netinst los descarga todos durante la instalación. Ninguna de las dos arranca un sistema live. Las imágenes de Raspberry Pi y Pinebook están listas para arrancar y se escriben en una tarjeta SD. Kali está hecha para pruebas de penetración, no como primer sistema Linux.",
      verify:
        "Junto a los archivos ISO, `SHA256SUMS` está firmado en `SHA256SUMS.gpg` por la clave 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5. La página [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) muestra cómo importar la clave y comprobar el archivo.",
      limits:
        "Secure Boot debe desactivarse: el núcleo de Kali no está firmado. El escritorio Xfce por defecto, con sus herramientas, necesita 2 GB de memoria y 20 GB de disco; un sistema sin escritorio arranca a partir de 128 MB de memoria. Las imágenes live se publican por torrent, así que el catálogo no las incluye.",
    },
    opensuse: {
      title: "ISO de openSUSE: SHA-256 de Tumbleweed y Leap | Bonk",
      description:
        "SHA-256 de los archivos ISO de openSUSE Tumbleweed, Leap y MicroOS, instaladores sin conexión y de red, por procesador, con los enlaces del editor.",
      choose:
        "Tumbleweed es una versión de publicación continua, actualizada constantemente. Leap tiene versiones fijas, con 24 meses de soporte a partir de Leap 16.0. La imagen offline o DVD contiene la mayoría de los paquetes; la imagen de red descarga los elegidos y necesita una conexión. MicroOS es un sistema pequeño para contenedores, con raíz de solo lectura y actualizaciones atómicas.",
      verify:
        "Cada ISO de Tumbleweed tiene un archivo `.sha256` y su firma `.sha256.asc`; las de Leap 16.0 son `.sha512` y `.sha512.asc`. Para Leap 16.0, el SHA-256 de arriba se calcula a partir del archivo, cuyo SHA-512 coincide con el publicado. La [página de descarga](https://get.opensuse.org/tumbleweed/) enlaza la suma de comprobación y la firma de cada imagen.",
      limits:
        "openSUSE pide 2 GB de memoria y 40 GB de disco libre. Una instantánea de Tumbleweed se reemplaza en pocos días: el hash de un archivo más antiguo ya no figura aquí, y el propio archivo desaparece del servidor. El editor desaconseja instalar desde sus imágenes live, que el catálogo no incluye.",
    },
    raspios: {
      title: "Imagen de Raspberry Pi OS: SHA-256, Lite y escritorio | Bonk",
      description:
        "SHA-256 de las imágenes de 64 bits de Raspberry Pi OS, Lite y escritorio, y del escritorio para PC, con el enlace de raspberrypi.com y el comando de escritura.",
      choose:
        "La imagen de escritorio es adecuada para una Raspberry Pi con pantalla. Lite solo tiene línea de comandos, para un servidor o una placa sin pantalla. Ambas son de 64 bits, para Raspberry Pi 3, 4 y 5. La imagen x86_64 es el mismo escritorio para un PC corriente; arranca desde una unidad USB.",
      verify:
        "En [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/), cada imagen tiene su carpeta, con un archivo `.sha256` y una firma `.sig`. El hash es el del archivo comprimido `.img.xz`: compárelo antes de descomprimirlo. Bonk toma este archivo tal cual y lo descomprime mientras lo escribe.",
      limits:
        "La Raspberry Pi original, la Raspberry Pi 2 y la primera Zero necesitan la versión de 32 bits, que este catálogo no incluye. Raspberry Pi recomienda una tarjeta de 32 GB para el escritorio y de 8 GB para Lite, siempre de menos de 2 TB. El primer arranque pide un nombre de usuario y una contraseña. Una versión principal nueva se instala desde cero, no se actualiza sobre la anterior.",
    },
    freebsd: {
      title: "ISO de FreeBSD: SHA-256 de disc1 y dvd1 | Bonk",
      description:
        "SHA-256 de las imágenes disc1 y dvd1 de FreeBSD para amd64, ARM64 y RISC-V, versiones con soporte y archivadas, con el enlace y el comando exacto.",
      choose:
        "La imagen disc1 contiene lo necesario para instalar FreeBSD sin red: el sistema, su código fuente y los ports. La imagen dvd1 añade paquetes ya compilados para un gestor de ventanas y algunas aplicaciones. El instalador funciona en modo texto. Dos ramas de publicación tienen soporte en paralelo, cada una con sus propias imágenes.",
      verify:
        "La carpeta de cada versión contiene los archivos `CHECKSUM.SHA256` y `CHECKSUM.SHA512`, uno por procesador. El proyecto los publica también firmados con PGP, en la página de firmas de cada versión, por ejemplo [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/).",
      limits:
        "Una versión tiene soporte hasta tres meses después de la siguiente de su misma rama, y una rama, a partir de FreeBSD 15, durante cuatro años. El medio de instalación necesita 256 MiB de memoria en amd64. RISC-V es una plataforma de nivel 2. Las imágenes boot y memstick del editor no están en el catálogo.",
    },
    windows: {
      title: "ISO de Windows: SHA-256 y enlaces de Microsoft | Bonk",
      description:
        "SHA-256 de los archivos ISO de evaluación de Windows 11, LTSC y Windows Server, la página de Microsoft para la ISO comercial y el comando que crea una unidad USB.",
      choose:
        "La ISO comercial de Windows 11 viene de la página de Microsoft y pide una clave de producto. Los demás archivos son evaluaciones: 90 días para Windows 11 Enterprise y LTSC, 180 días para Windows Server. Microsoft las dirige a profesionales de TI. La evaluación IoT LTSC también existe para ARM64.",
      verify:
        "Microsoft enumera el SHA-256 de sus archivos ISO comerciales por idioma en la [página de descarga de Windows 11](https://www.microsoft.com/en-us/software-download/windows11), bajo «Verify your download». Para las evaluaciones, el hash de arriba se calcula a partir del archivo de Microsoft. Una ISO comercial se escribe con su hash: `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`.",
      limits:
        "Windows 11 pide un procesador de 64 bits, 4 GB de memoria, 64 GB de almacenamiento, TPM 2.0 y un PC compatible con Secure Boot. Bonk extrae la ISO a una unidad que arranca en BIOS y UEFI, de hasta 2 TiB, o solo en UEFI con `--table gpt`. Una vez caducada, la evaluación de Windows 11 Enterprise apaga el PC cada hora. El soporte de Windows 10 terminó el 2025-10-14.",
    },
    zorin: {
      title: "ISO de Zorin OS: SHA-256 de Core, Lite y Education | Bonk",
      description:
        "SHA-256 de los archivos ISO de Zorin OS Core, Lite y Education, para comparar con los de la página de ayuda del editor, con el enlace y el comando de escritura.",
      choose:
        "Core es la edición gratuita para el uso diario. Education añade programas para escuelas. Lite tiene el escritorio Xfce, para un equipo antiguo; el editor prevé dejar de ofrecerla después de Zorin OS 18. Pro la vende el editor y no está en el catálogo. Cada edición se puede probar desde la unidad antes de la instalación.",
      verify:
        "Zorin publica el SHA-256 de sus archivos ISO actuales en la página de ayuda [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/). El hash de arriba se calcula a partir del archivo de un espejo: compárelo con esa página.",
      limits:
        "Zorin OS necesita un procesador Intel o AMD de 64 bits y 2 GB de memoria, con 15 GB de disco para Core y 35 GB para Education. No hay imagen para ARM, incluido Apple silicon. Education necesita una unidad de 16 GB. Zorin OS arranca con Secure Boot activado en la mayoría de los equipos; en los demás, la ayuda del editor indica que se desactive. Zorin OS 18 recibe actualizaciones hasta junio de 2029 como mínimo.",
    },
    manjaro: {
      title: "ISO de Manjaro: SHA-256 de KDE, GNOME y Xfce | Bonk",
      description:
        "SHA-256 de los archivos ISO de Manjaro con KDE Plasma, GNOME o Xfce, y de las imágenes de Manjaro ARM, con su enlace y el comando que las escribe.",
      choose:
        "Las tres imágenes oficiales x86_64 se diferencian por su escritorio: KDE Plasma se puede ajustar en profundidad, GNOME es moderno y sobrio, Xfce es ligero. Cada una arranca en modo live y se instala con un instalador gráfico. Las imágenes ARM están listas para arrancar, en una Raspberry Pi 4 o una placa ARM64 genérica.",
      verify:
        "En el servidor de descargas, cada ISO tiene un archivo `.sha256` y una firma `.sig` en la misma dirección: añada la extensión al enlace de arriba. La [página de descarga de Manjaro](https://manjaro.org/products/download/x86) conduce a las imágenes actuales. Las imágenes ARM solo vienen con un SHA-1; su SHA-256 de arriba se calcula a partir del archivo.",
      limits:
        "Las imágenes ARM de Manjaro datan de 2023, y no se ha publicado ninguna posterior. Manjaro es una distribución de publicación continua: un sistema instalado sigue sus actualizaciones, y una ISO nueva sirve para una instalación nueva. Las imágenes x86_64 no arrancan en un equipo ARM. Las ediciones de la comunidad, como Cinnamon, i3 y Sway, no están en el catálogo.",
    },
    rockylinux: {
      title: "ISO de Rocky Linux: SHA-256 de minimal, DVD y boot | Bonk",
      description:
        "SHA-256 de los archivos ISO minimal, DVD, boot y live de Rocky Linux, versiones 8, 9 y 10, para x86_64 y ARM64, con las imágenes de Raspberry Pi.",
      choose:
        "La imagen minimal instala un servidor pequeño sin necesidad de red. El DVD instala un servidor o un escritorio, también sin necesidad de red, y supera los 10 GB. La imagen boot descarga lo que instala. Las imágenes live arrancan un escritorio: Workstation es GNOME, KDE es Plasma. Las imágenes de Raspberry Pi y SBC se escriben en una tarjeta SD.",
      verify:
        "Cada carpeta de ISO contiene un archivo `CHECKSUM` y su firma `CHECKSUM.asc`. Cada versión principal tiene su propia clave de firma: las huellas están en [GPG key info](https://rockylinux.org/resources/gpg-key-info).",
      limits:
        "En x86_64, Rocky Linux 10 necesita un procesador x86-64-v3, como mínimo Intel Haswell o AMD Excavator. El editor pide 2 GB de memoria para una instalación en modo texto, y da soporte a cada versión durante diez años. Las ISO minimal, DVD y boot para ARM64 no arrancan si se escriben solas en una unidad: van en una [bóveda de Bonk](/docs/#vault), que arranca con Secure Boot desactivado.",
    },
    almalinux: {
      title: "ISO de AlmaLinux: SHA-256 para x86_64, v2 y ARM64 | Bonk",
      description:
        "SHA-256 de los archivos ISO de AlmaLinux 8, 9 y 10, incluidas la compilación x86-64-v2 y las imágenes de Raspberry Pi, con enlaces a repo.almalinux.org.",
      choose:
        "La imagen minimal se instala sin red, el DVD contiene casi todos los paquetes y la imagen boot descarga lo que instala. Para la versión 10, elija la imagen x86-64-v2 cuando el procesador sea más antiguo que x86-64-v3. Las imágenes live arrancan GNOME, KDE, MATE o Xfce. Una Raspberry Pi 3 necesita una imagen cuyo nombre de archivo contenga mbr.",
      verify:
        "El archivo `CHECKSUM` de cada carpeta de ISO lleva su propia firma, y `gpg --verify CHECKSUM` la comprueba. La clave de cada versión está en repo.almalinux.org, y la [guía de instalación](https://wiki.almalinux.org/documentation/installation-guide.html) da los comandos en Linux, macOS y Windows.",
      limits:
        "El soporte de seguridad termina el 2029-05-31 para la versión 8, el 2032-05-31 para la 9 y el 2035-05-31 para la 10. El software de otros editores compilado para la versión 10 puede rechazar un procesador x86-64-v2. AlmaLinux pide 1,5 GB de memoria. Las ISO minimal, DVD y boot para ARM64 arrancan desde una [bóveda de Bonk](/docs/#vault), no desde una unidad en la que se escriben solas.",
    },
    alpine: {
      title: "ISO de Alpine Linux: SHA-256 de standard y virt | Bonk",
      description:
        "SHA-256 de los archivos ISO standard, extended y virt de Alpine Linux, para x86_64, ARM64 y RISC-V, con el enlace, la clave GPG y el comando de escritura.",
      choose:
        "La imagen standard basta para empezar y descarga el resto. La imagen extended contiene los paquetes comunes y el microcódigo del procesador, para un router o un servidor que funciona desde la memoria. La imagen virt tiene un núcleo más pequeño, hecho para máquinas virtuales. Las tres arrancan una línea de comandos, donde `setup-alpine` instala el sistema.",
      verify:
        "Cada ISO tiene un archivo `.sha256` y una firma `.asc`. La [página de descargas de Alpine](https://alpinelinux.org/downloads/) indica la huella de la clave: 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A. Alpine aconseja descargar ambos archivos de su propio sitio y no de un espejo.",
      limits:
        "Secure Boot debe desactivarse para la instalación; puede configurarse después. Una instalación desde la ISO necesita 320 MB de memoria, y el sistema instalado 128 MB. Una rama tiene soporte durante unos dos años, y sus paquetes de la comunidad hasta la siguiente rama. Alpine se basa en musl y BusyBox.",
    },
    nixos: {
      title: "ISO de NixOS: SHA-256 de graphical y minimal | Bonk",
      description:
        "SHA-256 de los archivos ISO graphical y minimal de NixOS, x86_64 y ARM64, para cada versión con soporte, con el enlace de releases.nixos.org.",
      choose:
        "La imagen graphical arranca un escritorio live con un instalador gráfico, que ofrece varios escritorios. La imagen minimal es más pequeña y tiene línea de comandos y herramientas de rescate: la instalación se escribe a mano en un archivo de configuración. Ambas existen para x86_64 y ARM64.",
      verify:
        "La [página de descarga de NixOS](https://nixos.org/download/) enlaza el SHA-256 de cada imagen. El mismo archivo está en la dirección de la ISO seguida de `.sha256`. El enlace de arriba corresponde a una compilación exacta, y el hash es el de esa compilación: el enlace del sitio a la última versión pasa a otra más reciente en cada actualización del canal.",
      limits:
        "El manual de NixOS pide desactivar Secure Boot para arrancar en UEFI. Las imágenes ARM64 no tienen arranque USB propio: Bonk las escribe en [modo híbrido](/docs/#hybrid), y la unidad arranca solo en UEFI. Para un archivo descargado aparte: `bonk disk write <DISK> nixos.iso --mode hybrid --yes`.",
    },
    tails: {
      title: "Imagen USB de Tails: SHA-256 y enlace oficial | Bonk",
      description:
        "SHA-256 de la imagen USB actual de Tails, el enlace de tails.net, su firma OpenPGP, el hardware que necesita y el comando que escribe la unidad.",
      choose:
        "El catálogo contiene la imagen USB, el archivo que Tails prepara para las unidades USB. El archivo ISO del editor es para un DVD o una máquina virtual. Elija la versión actual: Tails es un sistema live que arranca desde la unidad y no instala nada en el equipo.",
      verify:
        "La [página de descarga de Tails](https://tails.net/install/download/) comprueba el archivo dentro del navegador, y ofrece una firma OpenPGP, un archivo `.sig`, hecha con la clave de firma de Tails. La página enlaza un análisis de estos métodos. Un hash demuestra que el archivo es el que se indica, no quién lo hizo: eso lo demuestra la firma.",
      limits:
        "Tails pide una unidad USB de 8 GB, 3 GB de memoria y un procesador x86-64. No funciona en Apple silicon, teléfonos, tabletas ni Raspberry Pi, y algunas tarjetas Nvidia o AMD Radeon no funcionan. Arranca con Secure Boot activado. Escribir la imagen sobre una unidad USB de Tails existente borra su almacenamiento persistente.",
    },
    bazzite: {
      title: "ISO de Bazzite: SHA-256 para PC, NVIDIA y consolas portátiles | Bonk",
      description:
        "SHA-256 de los archivos ISO de Bazzite: KDE o GNOME, NVIDIA, y el modo de juego de Steam para consolas portátiles y para el salón, con los enlaces del editor.",
      choose:
        "Las imágenes KDE y GNOME son para un PC de escritorio o un portátil con gráficos AMD o Intel. La imagen nvidia, llamada nvidia-open por el editor, es para las tarjetas GTX 16, RTX y posteriores. Las imágenes con el modo de juego de Steam arrancan directamente en Steam, para una consola portátil o un PC junto a la TV, y necesitan una cuenta de Steam.",
      verify:
        "Cada ISO tiene un archivo de suma de comprobación en su propia dirección, seguida de `-CHECKSUM`, con su SHA-256. Una imagen se reemplaza con el mismo nombre: un hash distinto puede ser el de otra compilación. La [guía de instalación](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) muestra cómo calcular el hash del archivo.",
      limits:
        "Bazzite arranca solo en UEFI, y pide 8 GB de memoria, 64 GB en un SSD y una tarjeta gráfica con Vulkan 1.3. Con Secure Boot activado, la clave de Universal Blue debe registrarse en el primer arranque, con la contraseña `universalblue`. Las imágenes para las tarjetas GTX 900 y 10 no están en el catálogo. La más grande necesita una unidad de 16 GB.",
    },
    mxlinux: {
      title: "ISO de MX Linux: SHA-256 de Xfce, KDE y Fluxbox | Bonk",
      description:
        "SHA-256 de los archivos ISO de MX Linux Xfce, Xfce AHS, KDE y Fluxbox, con el enlace, la clave de firma de cada edición y el comando de escritura.",
      choose:
        "Xfce es la edición estándar. La imagen ahs tiene el mismo escritorio con firmware y controladores gráficos más recientes, para hardware reciente como un procesador Intel de 10.ª generación o gráficos AMD Ryzen. KDE Plasma también se basa en ahs. Fluxbox es un gestor de ventanas sin escritorio completo. Las cuatro arrancan en modo live e incluyen un instalador.",
      verify:
        "Cada ISO tiene un archivo `.sha256`, una copia firmada `.sha256.asc` y una firma `.sig`. La clave depende de la edición: 9B68A1E8B9B6375C para Xfce, 70938C780679EE98 para KDE, 409C71B3BCFDED0A para Fluxbox. Las huellas completas están en [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/).",
      limits:
        "Las imágenes son para PC de 64 bits. Una firma comprobada con la clave de otra edición falla, aunque el archivo sea correcto. Las instantáneas mensuales de MX Linux no están en el catálogo, y su hash se desconoce aquí. Los archivos los sirve SourceForge, cuyo enlace lleva a un espejo.",
    },
    centos: {
      title: "ISO de CentOS Stream: SHA-256 de las versiones 9 y 10 | Bonk",
      description:
        "SHA-256 de los archivos ISO de CentOS Stream 9 y 10, DVD, boot y live, para x86_64 y ARM64, por fecha de compilación, con enlaces a mirror.stream.centos.org.",
      choose:
        "Stream 9 y 10 figuran con su fecha de compilación: el identificador de cada imagen y su nombre de archivo indican la versión principal. El DVD contiene los paquetes, y la imagen boot los descarga. Las imágenes live, hechas por el grupo Alternative Images, arrancan GNOME, KDE, Xfce, MATE o Cinnamon sin instalar nada.",
      verify:
        "La carpeta de ISO contiene un archivo `SHA256SUM`, y uno para cada imagen. La carpeta de las imágenes live añade la firma `SHA256SUM.asc`, hecha con la clave del grupo AltImages. La [página de claves de CentOS](https://www.centos.org/keys/) da las claves del proyecto y de sus grupos.",
      limits:
        "CentOS Stream 9 termina el 2027-05-31 y CentOS Stream 10 el 2030-05-31. CentOS Stream va justo por delante de Red Hat Enterprise Linux; CentOS Linux 7 y 8 han terminado y no figuran. Una compilación se reemplaza por la siguiente: un hash que ya no aparece puede ser el de una fecha anterior. El DVD necesita una unidad de 16 GB, o de 32 GB en algunos casos.",
    },
  },
};
