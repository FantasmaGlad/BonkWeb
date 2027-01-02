import { guidesEs } from "./docs/es";
import type { Dictionary } from "./en";
import { notesEs } from "./notes/es";
import { systemsEs } from "./systems/es";

export const es: Dictionary = {
  titles: {
    home: "Escribir unidades USB y discos de arranque | Bonk",
    marketplace: "Imágenes de Linux, BSD y Windows con SHA-256 | Bonk",
    docs: "Cómo escribir y verificar una unidad USB de arranque | Bonk",
    download: "Descargar para Linux, Windows, macOS, FreeBSD, Android | Bonk",
    releases: "Todas las versiones y sus notas | Bonk",
    privacy: "Política de privacidad | Bonk",
    processor: (name) => `Descargar para procesadores ${name} | Bonk`,
    release: (version) => `Versión ${version}: archivos y hashes | Bonk`,
    notFound: "Página no encontrada | Bonk",
  },
  descriptions: {
    home: "Bonk escribe imágenes de Linux, BSD y Windows en unidades USB, y las graba en CD, DVD y BD en Linux y Android, a partir de los archivos de cada editor verificados con SHA-256. Licencia MIT; Linux, FreeBSD, Windows, macOS y Android.",
    marketplace: (systems, images) =>
      `Enlaces oficiales y hashes SHA-256 de ${images} imágenes de ${systems} sistemas, revisados cada día en cada editor.`,
    docs: "Cómo escribir una unidad de arranque o grabar un disco con Bonk, en la ventana o en la línea de comandos, verificar el resultado y qué hacer si algo falla.",
    download: "Paquetes de Bonk para Linux, FreeBSD, Windows, macOS y Android, y sus comandos.",
    releases:
      "Todas las versiones publicadas de Bonk, con sus archivos para Linux, FreeBSD, Windows, macOS y Android por procesador.",
    privacy:
      "Sin cuenta, sin telemetría y sin publicidad: qué queda en el dispositivo, qué servidores se contactan, qué registran los sitios y el aviso legal.",
    processor: (name, systems) =>
      `Bonk para procesadores ${name}: la ventana y la línea de comandos para ${systems}.`,
    release: (version) =>
      `Archivos de Bonk ${version} por sistema y procesador, con sus notas de versión y sus hashes.`,
  },
  breadcrumb: "Ruta de navegación",
  skip: "Ir al contenido",
  nav: {
    label: "Bonk",
    systems: "Sistemas",
    docs: "Guía",
    download: "Descarga",
    downloadMore: " y comandos",
    releases: "Versiones",
    gitlab: "Copia de respaldo en GitLab",
    github: "Código fuente en GitHub",
  },
  footer: {
    tagline: "Unidades USB y discos de arranque.",
    label: "Mapa del sitio",
    product: "Bonk",
    resources: "Recursos",
    project: "Proyecto",
    systems: "Sistemas",
    docs: "Guía",
    download: "Descarga",
    commands: "Comandos",
    versions: "Versiones",
    source: "Código fuente",
    mirror: "Copia de respaldo en GitLab",
    collaboration: "Documentación del proyecto",
    support: "Apoyar",
    discordBot: "Bot de Discord",
    mirrorReleases: "copia de respaldo en GitLab",
    releases: "Todos los archivos y hashes",
    allCommands: "Todos los comandos",
    catalog: "Catálogo firmado",
    packages: "Repositorios de paquetes",
    security: "Informar de una vulnerabilidad",
    privacy: "Política de privacidad",
    policy: "Política de seguridad",
  },
  common: {
    firstDrive:
      "¿Primera unidad? La [guía ilustrada](/docs/write-usb/) va de la descarga al arranque.",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Copia rechazada: seleccione el texto",
    catalogFailed:
      "El catálogo no se puede leer en este momento. Inténtelo de nuevo dentro de un momento.",
    loadFailed: "No se ha podido cargar esta parte de la página. Vuelva a cargarla.",
    stats: (systems, images) => `${systems} sistemas, ${images} imágenes`,
    status: {
      shared:
        "Crostini ve una unidad USB una vez que esta se activa para Linux en la configuración de ChromeOS (entorno de desarrollo de Linux, Administrar dispositivos USB).",
    },
  },
  home: {
    title: "Escriba un sistema de arranque en una unidad USB.",
    lead: "Bonk funciona en Linux, Windows, macOS, FreeBSD y Android. Escribe imágenes de Linux, BSD y Windows que llegan directamente de sus editores, y las graba en CD, DVD y BD en Linux y Android.",
    download: "Descargar Bonk",
    downloads: "Descargas",
    downloadsTitle:
      "Descargas de todos los archivos de las versiones publicadas de Bonk, contadas cada día",
    version: "Versión",
    versionTitle: "Última versión de Bonk y su fecha de publicación",
    downloadFor: (system) => `Descargar para ${system}`,
    detected: "Detectado:",
    unknown: "Su navegador no indica qué equipo es este.",
    otherDevice: "Bonk funciona en un ordenador o en Android.",
    otherSystem: "Otro sistema",
    explore: "Explorar los sistemas",
    catalogTitle: "El catálogo",
    catalogText:
      "Enlaces oficiales de descarga y hashes SHA-256, revisados cada día en cada editor. Bonk no aloja ni modifica nada.",
    recent: "Últimas versiones",
    seeAll: (systems) => `Ver los ${systems} sistemas`,
    chooseSystem: "Elija un sistema",
  },
  market: {
    title: "Sistemas",
    intro:
      "Enlaces oficiales y hashes SHA-256, revisados cada día en cada editor. Aquí no se aloja nada.",
    search: "Buscar un sistema o pegar un SHA-256",
    searchPlaceholder: "Ubuntu, Fedora, Windows…",
    hash: {
      label: "Buscar una imagen por su SHA-256",
      help: "Pegue el hash, o su línea de SHA256SUMS.",
      known: "En el catálogo de Bonk, este hash corresponde a:",
      official: "Enlace oficial del editor",
      view: "Ver esta imagen",
      unknown:
        "Este hash no está en el catálogo de Bonk. Eso no dice nada del archivo: puede ser otra versión, una descarga incompleta o un archivo modificado. Compare el hash con el que indica el editor.",
      invalid:
        "Esto no es un SHA-256. Introduzca un solo hash de 64 caracteres: cifras y letras de la a a la f.",
      reading: "Se está leyendo el catálogo.",
      failed: "El catálogo no se puede leer: no se ha buscado este hash.",
    },
    images: {
      title: "SHA-256 de cada imagen",
      older: "Versiones sin soporte y versiones archivadas",
      noHash: "El catálogo no tiene SHA-256 para esta imagen.",
      copy: (image) => `Copiar el SHA-256 de ${image}`,
      copyFailed: "Copia rechazada: seleccione el hash",
      jump: (images) => `Imágenes y su SHA-256 (${images})`,
      whole: "Mostrar los hashes completos",
      check:
        "Para comprobar un archivo, calcule su SHA-256 y péguelo abajo: la página indica a qué imagen corresponde. [Cómo calcularlo](/docs/verify-iso/)",
      stale: (date) => `El archivo del editor no se ha podido comprobar desde el ${date}.`,
    },
    menuOpen: "Categorías y filtros",
    menuHide: "Ocultar el menú",
    menuClose: "Cerrar",
    menuShow: (count) => `Ver los resultados (${count})`,
    menuSkip: "Ir a los sistemas",
    results: (count) => `Resultados: ${count}`,
    active: "Filtros activos",
    remove: (filter) => `Quitar el filtro ${filter}`,
    categoriesLabel: "Categorías",
    allCategories: "Todas",
    liveNote:
      "Live: arranca desde la unidad para probar el sistema, y después lo instala si lo desea.",
    variants: "Variantes",
    chosen: "Variante elegida",
    groups: {
      desktop: "Con escritorio",
      choice: "Escritorio elegido durante la instalación",
      headless: "Sin escritorio",
      unstated: "Escritorio no indicado",
      boards: "Placas ARM (tarjeta SD)",
      vault: "Desde una bóveda de Bonk",
      elsewhere: "Solo disco óptico o máquina virtual",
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
      pixel: "Escritorio de Raspberry Pi",
      none: "Sin escritorio",
      choice: "Escritorio a elegir",
    },
    desktopHints: {
      unity: "escritorio clásico de Ubuntu",
      ukui: "escritorio parecido a Windows",
      gnome: "escritorio completo",
      kde: "escritorio completo",
      xfce: "escritorio ligero",
      lxqt: "escritorio muy ligero",
      lxde: "escritorio muy ligero",
      mate: "escritorio clásico y ligero",
      cinnamon: "escritorio clásico",
      budgie: "escritorio sencillo",
      none: "servidores, o un sistema montado pieza a pieza",
      choice: "el instalador ofrece varios",
    },
    kinds: {
      live: "live",
      installer: "instalador",
      netinst: "instalador de red",
      preinstalled: "imagen lista para arrancar",
      rescue: "rescate",
    },
    base: "Base",
    desktop: "Escritorio",
    archives: "Versiones archivadas",
    archivesNote: "Todas las versiones de esta lista están sin soporte o archivadas.",
    arch: "Procesador",
    any: "Cualquiera",
    specRam: (size) => `${size} de RAM`,
    specDrive: (size) => `unidad de ${size} GB`,
    lts: "LTS",
    endOfLife: "fin de vida",
    noMatch: "Ningún sistema coincide.",
    searchAll: "Buscar en todos los sistemas",
    clear: "Borrar todo",
    unknownSystem: "Este sistema no está en el catálogo.",
    site: "Sitio del editor",
    ramSource: "Memoria indicada por el editor:",
    notAffiliated: (owner) => `Sin relación con ${owner}`,
    architecture: "Arquitectura",
    version: "Versión",
    standard: "Estándar",
    openInBonk: "Abrir en Bonk",
    getBonk: "Obtener Bonk primero",
    needsBonk: "Obtener Bonk para escribirlo",
    downloadImage: "Descargar la imagen",
    publisherPage: "Página del editor",
    verification: "Verificación",
    size: "Tamaño",
    bytes: (count) => `${count} bytes`,
    command: "Desde la línea de comandos",
    commandHint: (placeholder, command) =>
      `Sustituya ${placeholder} por un identificador indicado por ${command}.`,
    vaultHint: (command) =>
      `La unidad debe ser ya una bóveda: \`${command}\` crea una y borra la unidad. Guía: [Varios sistemas en una unidad](/docs/#vault).`,
    discHint:
      "El comando graba en Linux y en Termux; la aplicación de Android graba con un grabador USB. Guía: [Grabar un CD, DVD o BD](/docs/#burn).",
    routes: {
      drive: "",
      hybrid:
        "Arranca solo en UEFI, desde una unidad USB escrita en modo híbrido. Bonk aplica ese modo a esta imagen por sí mismo; un archivo descargado aparte necesita `--mode hybrid`.",
      vault:
        "Arranca desde una bóveda de Bonk, una unidad USB que lleva varias imágenes ISO; escrita sola en una unidad, no arranca.",
      disc: "Arranca desde un CD, DVD o BD, o en una máquina virtual: este archivo no arranca desde una unidad USB.",
    },
    notes: notesEs,
    systems: systemsEs,
  },
  docs: {
    title: "Guía",
    intro:
      "Desde la unidad o el disco vacíos hasta el soporte escrito y verificado, en la ventana o en la línea de comandos.",
    contents: "Contenido",
    pages: {
      groups: {
        first: "Primeros pasos",
        need: "Según la necesidad",
        scripts: "Scripts y series",
      },
      items: {
        "write-usb": {
          title: "Crear un primer USB de arranque",
          need: "De una unidad vacía a un PC que arranca desde ella, con una imagen por paso y sin comandos.",
        },
        "reuse-usb": {
          title: "Volver a usar una unidad para archivos",
          need: "Tras una escritura, la unidad parece vacía o ilegible: devolverle todo su tamaño.",
        },
        "windows-usb-linux-mac": {
          title: "Crear una unidad de Windows desde Linux o un Mac",
          need: "Instalar Windows en un PC cuando el equipo disponible no funciona con Windows.",
        },
        "bootable-usb-android": {
          title: "Crear un USB de arranque desde Android",
          need: "Escribir una unidad desde un teléfono o una tableta, sin ordenador y sin root.",
        },
        "multiboot-usb": {
          title: "Poner varios sistemas en una unidad USB",
          need: "Llevar varias imágenes ISO y elegir una en un menú al arrancar.",
        },
        "verify-iso": {
          title: "Verificar una ISO antes de escribirla",
          need: "Saber que una imagen descargada es la del editor: SHA-256, firma y la comprobación que hace Bonk.",
        },
        automate: {
          title: "Escribir unidades USB desde un script, una o varias",
          need: "JSON, códigos de salida, hash obligatorio, ensayos, progreso y un script para varias unidades.",
        },
      },
    },
    guides: guidesEs,
  },
  processors: {
    nav: "Procesadores",
    detected: "el suyo",
    heading: (name) => `Bonk para procesadores ${name}`,
    names: {
      x86_64: "x86 de 64 bits (x86_64, AMD64)",
      aarch64: "ARM64 (AArch64)",
      i686: "x86 de 32 bits (i686, i386)",
      riscv64: "RISC-V (riscv64)",
    },
    notes: {
      x86_64: "",
      aarch64: "",
      i686: "Necesita un procesador con SSE2.",
      riscv64: "",
    },
    managers:
      "Los gestores de paquetes y el script de instalación eligen el procesador por sí mismos:",
  },
  releases: {
    title: "Versiones",
    intro:
      "Todas las versiones publicadas, con los archivos que ofrece su página por sistema y procesador.",
    all: "todas las versiones",
    latest: "última",
    files: (count) => `${count} archivos para descargar`,
    everyFile: (release) =>
      `La [versión publicada en GitHub](${release}) contiene todos los archivos.`,
    notes: "Notas de versión",
    neighbors: "Otras versiones",
    older: "Más antigua",
    newer: "Más reciente",
  },
  install: {
    title: "Descarga y comandos",
    intro: (version, date) => `Bonk ${version}, publicado el ${date}.`,
    sections: {
      apps: "Aplicaciones",
      terminal: "Gestores de paquetes",
      cli: "Solo línea de comandos",
      commands: "Comandos",
    },
    sectionTexts: {
      apps: "La ventana y la línea de comandos, para Linux, FreeBSD, Windows, macOS y Android.",
      terminal: (managers) => `Repositorios ${managers}.`,
      cli: "El mismo programa, sin ventana ni bibliotecas gráficas.",
      commands: "De una unidad vacía a una unidad escrita, y después los comandos principales.",
    },
    appsText:
      "Un solo programa: la ventana y la línea de comandos. Ambos graban discos en Linux; en Android, la aplicación los graba con un grabador USB.",
    anyDistribution: "Cualquier distribución",
    universal: "Universal",
    macHost: {
      intel: "Mac Intel, macOS 12 a 26",
      appleSilicon: "Mac con Apple silicon, macOS 12+",
    },
    osNote: {
      linux: "",
      freebsd:
        "Escribir una unidad se hace desde la línea de comandos, como root mediante doas o sudo.",
      windows: "",
      macos:
        "El .dmg contiene la aplicación con ventana; la línea de comandos viene de Homebrew o del script de instalación. Mac Intel: macOS 12 a 26, la última versión que Apple les destina.",
      android: "Para teléfonos ARM64, y x86_64 para Chromebooks, con un adaptador USB, sin root.",
    },
    terminalText:
      "El repositorio de su gestor de paquetes instala Bonk y lo mantiene actualizado. Con APT, DNF y Zypper, el centro de software también lo muestra. Los paquetes de Linux completan el comando `bonk` en bash, zsh y fish.",
    steps: { install: "Instalar", update: "Actualizar", remove: "Quitar" },
    coming: "próximamente",
    scriptText:
      "La misma instalación en un solo comando: el script comprueba la clave del repositorio, añade el repositorio y después instala Bonk.",
    cliText:
      "Para servidores y scripts: todos los comandos, sin ventana ni bibliotecas gráficas. Se instala en lugar del programa completo, con el mismo nombre.",
    cliScript: "Script de instalación",
    cliScriptText:
      "Sin derechos de administrador en Linux, macOS y Windows. Vuelva a ejecutarlo para actualizar.",
    scriptRemove: {
      unix: "Para desinstalar, elimine el programa y después la línea `PATH` que el script añadió a `~/.zshrc`, `~/.bashrc`, `~/.bash_profile` o `~/.profile`.",
      windows: "Para desinstalar, elimine la carpeta y después quítela de la `Path` del usuario.",
      termux: "Para desinstalar, quite el paquete y después el repositorio de Bonk y su clave.",
    },
    unix: "Linux, macOS",
    windows: "Windows (PowerShell)",
    termux: "Termux (Android)",
    termuxText:
      "Sin root, mediante termux-usb: la aplicación Termux:API procede de la misma fuente que Termux (F-Droid o GitHub). El script añade el repositorio de Bonk a pkg, que lo instala y lo actualiza (pkg install bonk, pkg upgrade).",
    cliPackages: "Paquete bonk-cli",
    cliSwitch: (swapping, removing) =>
      `bonk y bonk-cli instalan el mismo comando. ${swapping} sustituyen uno por otro; con ${removing}, retire primero el otro.`,
    cliRemove:
      "Para desinstalar el paquete, indique `bonk-cli` en los comandos de eliminación de [los gestores de paquetes](/install/#terminal); las líneas del repositorio y de la clave no cambian.",
    cliArchives: "Archivos comprimidos",
    commandsText:
      "Ejecute `bonk` solo para abrir la ventana. El mismo trabajo se hace desde una terminal: los comandos principales aparecen abajo, y la [referencia de comandos](/commands/) los recoge todos, con sus códigos de error.",
    flowTitle: "De una unidad vacía a una unidad escrita",
    commandsTitle: "Comandos",
    arguments: "Argumentos",
    options: "Opciones",
    advanced: "Opciones avanzadas",
    global: "Opciones de todos los comandos",
  },
  notFound: {
    title: "Página no encontrada",
    lead: "Ninguna página de este sitio tiene esta dirección.",
    home: "Volver a la página de inicio",
  },
};
