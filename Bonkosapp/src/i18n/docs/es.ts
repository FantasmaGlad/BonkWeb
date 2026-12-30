import type { Guide } from "../../types/guide";
import { burnEs } from "./burn/es";
import { releaseEs } from "./release/es";

export const guidesEs: readonly Guide[] = [
  {
    id: "start",
    title: "Antes de empezar",
    summary: "Qué hace Bonk y qué necesita.",
    blocks: [
      {
        kind: "text",
        text: "Bonk escribe una imagen de arranque en una unidad USB o en una tarjeta SD: un instalador de Linux, BSD o Windows, un sistema live, una herramienta de rescate. En Linux y Android, además, [graba discos](/docs/#burn). Escribir borra toda la unidad: copie primero lo que quiera conservar.",
      },
      {
        kind: "text",
        text: "Obtenga Bonk en la [página de descarga](/install/). Un solo programa incluye la ventana y el comando `bonk` en Linux, FreeBSD, Windows y macOS; en Android, la aplicación Bonk escribe la unidad. Las imágenes proceden del [catálogo](/images/): enlaces oficiales y hashes SHA-256, revisados cada día en cada editor.",
      },
      {
        kind: "text",
        text: "Necesita una unidad al menos tan grande como la imagen y una conexión de red, salvo que la imagen ya esté en este equipo. Bonk pide al sistema el derecho a escribir en un disco cuando lo necesita.",
      },
    ],
  },
  {
    id: "window",
    title: "Escribir una unidad con la ventana",
    summary: "Elegir la unidad, después la imagen y, por último, confirmar.",
    blocks: [
      {
        kind: "text",
        text: "Cada paso de una primera unidad tiene su imagen en la [página ilustrada](/docs/write-usb/): la unidad, el sistema, el resumen, la escritura y la verificación.",
      },
      {
        kind: "text",
        text: 'Para un archivo de este equipo o una dirección https://, abra "Other image or options..." en lugar del menú del catálogo. Indique el hash SHA-256 del editor, o la ruta o la dirección de su archivo SHA256SUMS: Bonk lo comprueba antes de tocar la unidad. Una dirección lo exige.',
      },
      {
        kind: "text",
        text: 'Una vez seleccionada la unidad, el catálogo conserva las imágenes que arrancan desde ella. El filtro "Whole list" muestra también las demás, cada una con su motivo y el botón "Write anyway", que escribe los bytes tal cual: es posible que la unidad no arranque. La aplicación de Android tiene el mismo filtro.',
      },
      {
        kind: "text",
        text: 'El botón "Catalog" muestra todos los sistemas. "Incognito" envía el tráfico de red de Bonk a través de Tor, cuando Tor Browser, Orbot o el servicio tor están en marcha.',
      },
    ],
  },
  {
    id: "command-line",
    title: "Escribir desde la línea de comandos",
    summary: "Tres comandos desde una unidad vacía hasta una unidad escrita.",
    blocks: [
      {
        kind: "text",
        text: "Liste las unidades y anote el identificador estable de la suya, que aparece abajo como `<DISK>`.",
      },
      { kind: "command", value: "bonk disk list" },
      {
        kind: "text",
        text: "Busque una imagen en el catálogo y anote su identificador, que aparece abajo como `<ID>`.",
      },
      { kind: "command", value: "bonk catalog list --search ubuntu" },
      {
        kind: "text",
        text: "`bonk catalog list --for <DISK>` conserva las imágenes que arrancan desde esta unidad; con el identificador de una unidad óptica, las que se graban en su disco y caben en él. `--anyway` escribe una imagen del catálogo que no arranca desde una unidad, con sus bytes tal cual.",
      },
      { kind: "text", text: "Escríbala. El enlace y el hash proceden del catálogo firmado." },
      { kind: "command", value: "bonk disk write <DISK> --image <ID> --yes" },
      {
        kind: "text",
        text: "Sin `--yes`, Bonk no escribe nada: nunca hace preguntas, así que un script no puede quedarse esperando una respuesta. `--dry-run` describe lo que se haría, sin escribir.",
      },
      {
        kind: "text",
        text: "También funciona un archivo o una dirección https:// (el formato se detecta por el contenido): .img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk. `--entry` indica la imagen de un archivo .zip o .7z que contiene varias. Indique el hash publicado con `--sha256`, o el archivo de sumas del editor con `--sha256-file`.",
      },
      { kind: "command", value: "bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes" },
      {
        kind: "text",
        text: "Todos los comandos y opciones aparecen en la [referencia de comandos](/commands/).",
      },
      {
        kind: "text",
        text: "Los resultados JSON, los códigos de salida y varias unidades a la vez están en la [página sobre scripts](/docs/automate/).",
      },
    ],
  },
  {
    id: "verify",
    title: "Verificar una unidad o un disco",
    summary: "Releer tras escribir, o comparar más tarde.",
    blocks: [
      {
        kind: "text",
        text: "Tras una escritura, Bonk relee la unidad y la compara con la imagen. Una unidad de Windows se relee siempre archivo a archivo; para las demás imágenes, `--no-verify` omite la relectura.",
      },
      {
        kind: "text",
        text: "Para comparar más tarde una unidad con una imagen, sin escribir nada:",
      },
      { kind: "command", value: "bonk disk verify <DISK> ubuntu.iso" },
      {
        kind: "text",
        text: "Con el identificador de una unidad óptica, en Linux y en Termux, el mismo comando compara el disco: con un archivo, o con el tamaño y el SHA-256 que el catálogo firmado indica para una imagen, sin descargarla. La imagen debe publicarse como archivo ISO.",
      },
      { kind: "command", value: "bonk disk verify <DRIVE> --image <ID>" },
      {
        kind: "text",
        text: "Un disco o una unidad que no coincide se notifica con E4002.",
      },
      {
        kind: "text",
        text: "Una imagen lleva su tabla de particiones de respaldo al final de sí misma, no al final de una unidad más grande. Bonk la repara tras escribir; `bonk disk repair-gpt <DISK> --dry-run` indica si una unidad la necesita.",
      },
    ],
  },
  {
    id: "windows",
    title: "Imágenes de instalación de Windows",
    summary: "Extraídas en una unidad que arranca, o rechazadas.",
    blocks: [
      {
        kind: "text",
        text: "Bonk analiza cada imagen antes de escribirla. Una ISO de Windows se extrae en una unidad desde la que el equipo puede arrancar; una imagen que no arrancaría desde una unidad se rechaza.",
      },
      {
        kind: "text",
        text: 'En la ventana, la casilla "Windows drive: MBR table" da una unidad que arranca en BIOS y UEFI, de hasta 2 TiB; sin marcar, la tabla es GPT y la unidad arranca solo en UEFI. En la línea de comandos, `--table` hace la misma elección.',
      },
      {
        kind: "text",
        text: 'Para escribir los bytes de una imagen tal cual, sin esta comprobación, marque "Write the bytes as they are" en la ventana, o indique `--mode raw`.',
      },
    ],
  },
  {
    id: "hybrid",
    title: "Imágenes hechas solo para DVD",
    summary: "El modo híbrido hace que arranquen desde una unidad, en UEFI.",
    blocks: [
      {
        kind: "text",
        text: "Algunas imágenes ISO arrancan desde un DVD y no desde una unidad. Bonk las escribe en modo híbrido: la imagen tal como se publicó, seguida de una MBR que nombra su imagen de arranque EFI. La unidad arranca solo en UEFI. Las imágenes del catálogo que necesitan este modo lo reciben sin ninguna opción; para un archivo, solicítelo:",
      },
      { kind: "command", value: "bonk disk write <DISK> image.iso --mode hybrid --yes" },
      {
        kind: "text",
        text: "Una ISO sin imagen de arranque EFI no puede hacerse híbrida y se rechaza, E3006.",
      },
    ],
  },
  {
    id: "vault",
    title: "Varios sistemas en una unidad",
    summary: "La bóveda guarda imágenes ISO una junto a otra y las arranca desde un menú.",
    blocks: [
      {
        kind: "text",
        text: "Una bóveda arranca en BIOS y UEFI con Secure Boot desactivado. En un PC con Windows cifrado con BitLocker, suspenda BitLocker antes de cambiar Secure Boot.",
      },
      {
        kind: "text",
        text: "Prepare la unidad. Esto la borra y crea una partición de datos exFAT y una partición de arranque EFI; la tabla MBR predeterminada arranca unidades de hasta 2 TiB, y `--table gpt` hace falta por encima.",
      },
      { kind: "command", value: "bonk vault init <DISK> --yes" },
      {
        kind: "text",
        text: "Añada una ISO. Bonk comprueba que el menú puede arrancarla, la copia de una sola pieza y la relee. `bonk disk info debian.iso` indica la familia de una imagen; `--image <ID>` la toma del catálogo en su lugar.",
      },
      { kind: "command", value: "bonk vault add <DISK> debian.iso --yes" },
      { kind: "text", text: "`bonk vault list <DISK>` lista las imágenes ISO de la bóveda." },
      { kind: "text", text: "`bonk vault remove <DISK> <NAME> --yes` quita una." },
      {
        kind: "text",
        text: "`bonk vault update <DISK> --yes` sustituye GRUB y el menú por los del catálogo cuando difieren; las imágenes ISO se conservan.",
      },
    ],
  },
  {
    id: "format",
    title: "Volver a usar una unidad para archivos",
    summary: "Devolver a la unidad todo su tamaño.",
    blocks: [
      {
        kind: "text",
        text: "Tras una imagen de sistema, una unidad ya no muestra todo su tamaño. `bonk format` le da una tabla de particiones, una partición y un sistema de archivos: FAT32 hasta 32 GiB, exFAT por encima.",
      },
      { kind: "command", value: "bonk format <DISK> --label DATA --yes" },
      {
        kind: "text",
        text: "La [página sobre archivos](/docs/reuse-usb/) dice por qué la unidad parece vacía tras una escritura, y da el comando que muestra primero el plan.",
      },
    ],
  },
  burnEs,
  {
    id: "backup",
    title: "Copiar una unidad o un disco a un archivo",
    summary: "Una imagen en bruto, releída tras la copia.",
    blocks: [
      {
        kind: "text",
        text: "`bonk backup` copia una unidad entera a un archivo de imagen en bruto del mismo tamaño que la unidad, y después relee el archivo. No escribe nada en la unidad y nunca sustituye un archivo existente. Desmonte antes la unidad: un archivo modificado durante la copia hace que la imagen sea incoherente.",
      },
      { kind: "command", value: "bonk backup <DISK> drive.img" },
      {
        kind: "text",
        text: "Con el identificador de una unidad óptica, en Linux y en Termux, copia el disco:",
      },
      { kind: "command", value: "bonk backup <DRIVE> disc.iso" },
      {
        kind: "text",
        text: "`bonk hash disc.iso` da el SHA-256, el SHA-512, el SHA-1 y el MD5 de un archivo, para compararlos con los que publica su editor. Una imagen comprimida se calcula tal como está almacenada.",
      },
    ],
  },
  {
    id: "safety",
    title: "Lo que Bonk rechaza",
    summary: "Las reglas que ninguna opción salta, y las que necesitan una.",
    blocks: [
      {
        kind: "text",
        text: "Bonk nunca escribe en el disco desde el que funciona el sistema: el filtro de seguridad siempre prevalece, incluso con `--force`. Otro disco interno necesita `--show-internal`, y la advertencia es entonces más fuerte.",
      },
      {
        kind: "text",
        text: "No se escribe nada sin confirmación: la ventana espera tres segundos, y la línea de comandos necesita `--yes`.",
      },
      {
        kind: "text",
        text: "Una imagen cuyo hash difiere del publicado se rechaza antes de tocar la unidad, y lo mismo ocurre con un catálogo sin firma válida, venga de donde venga.",
      },
      {
        kind: "text",
        text: "Un proxy o Tor que no responde detiene la conexión: Bonk nunca los esquiva.",
      },
    ],
  },
  {
    id: "network",
    title: "Proxy y Tor",
    summary: "Enviar todo el tráfico a través de un proxy o de Tor.",
    blocks: [
      {
        kind: "text",
        text: "Bonk puede enviar todo su tráfico a través de un proxy: `socks5h://`, `http://` o `https://`, con usuario y contraseña si hace falta. El proxy resuelve los nombres, así que un proxy que solo llega a IPv6 también funciona. Si el proxy no responde, Bonk se detiene con un error y nada sale directamente.",
      },
      {
        kind: "text",
        text: 'En la ventana o en la aplicación de Android, abra "Settings" y después "Proxy relay": escriba la dirección, el usuario y la contraseña, "Test" y después "Save". "Pause" conecta directamente y conserva la dirección hasta "Resume"; "Remove" la olvida. Mientras "Incognito" usa Tor, el proxy espera.',
      },
      {
        kind: "text",
        text: "En la línea de comandos, guárdelo una vez. Bonk lee la dirección desde la entrada estándar, nunca desde un terminal, así que la contraseña no queda en el historial de la shell: escríbala en un archivo que solo usted pueda leer.",
      },
      { kind: "command", value: "bonk config set proxy < proxy.txt" },
      {
        kind: "text",
        text: "`--proxy` se aplica a un solo comando y la variable `BONK_PROXY` a una sesión; ambos tienen prioridad sobre la configuración guardada, incluida la pausa. Para conectar directamente sin olvidar el proxy:",
      },
      { kind: "command", value: "bonk config set network.proxy_paused true" },
      {
        kind: "text",
        text: "`bonk network check` muestra la ruta en uso y comprueba que el catálogo es accesible a través de ella; `bonk config reset proxy` quita el proxy.",
      },
      {
        kind: "text",
        text: 'Tor: "Incognito" usa Tor cuando este está en marcha: Tor Browser o el servicio tor en la ventana, Orbot en la aplicación de Android. En la línea de comandos, indique Tor como proxy, por ejemplo `socks5h://127.0.0.1:9050`.',
      },
    ],
  },
  {
    id: "systems",
    title: "Notas por sistema",
    summary: "Permisos y configuración que dependen del equipo.",
    blocks: [
      {
        kind: "text",
        text: "Linux y Windows: escribir una unidad pide autorización al sistema; instalar solo la línea de comandos no necesita derechos de administrador. En Linux, el equipo no entra en suspensión durante una escritura, una grabación o una adición a una bóveda.",
      },
      {
        kind: "text",
        text: "macOS: permita que Bonk acceda a los volúmenes extraíbles cuando el sistema lo pida. El .dmg contiene la aplicación con ventana; la línea de comandos viene de Homebrew o del script de instalación.",
      },
      {
        kind: "text",
        text: "FreeBSD: Bonk se instala como root mediante pkg, desde el repositorio firmado de Bonk. Escribir una unidad se hace desde la línea de comandos, como root: ejecute `bonk disk write` mediante doas o sudo.",
      },
      {
        kind: "text",
        text: "Android: la aplicación Bonk escribe la unidad o graba el disco. En Termux, la línea de comandos funciona sin root, con la aplicación Termux:API de la misma fuente que Termux.",
      },
      {
        kind: "text",
        text: "Chromebook: en el entorno de desarrollo de Linux, active primero la unidad para Linux (configuración de ChromeOS, entorno de desarrollo de Linux, Administrar dispositivos USB). Una unidad va a un entorno cada vez: para la aplicación de Android, compártala con Google Play Store.",
      },
    ],
  },
  releaseEs,
  {
    id: "problems",
    title: "Cuando algo falla",
    summary: "Códigos de error, unidades que no aparecen e informes.",
    blocks: [
      {
        kind: "text",
        text: "Cada error tiene un código: `bonk explain E1003` explica uno, y `bonk explain` los lista todos.",
      },
      {
        kind: "text",
        text: "Una unidad no aparece en la lista: `bonk disk list --all` muestra también los discos excluidos, con el motivo.",
      },
      {
        kind: "text",
        text: "`bonk capabilities` indica lo que permite este equipo, y por qué no permite el resto.",
      },
      {
        kind: "text",
        text: "`bonk diagnose --output report.json` escribe un informe de soporte; los números de serie y el nombre de usuario quedan ocultos por defecto. Adjúntelo a una incidencia en [GitHub](https://github.com/FantasmaGlad/Bonk/issues).",
      },
      {
        kind: "text",
        text: "Una falla de seguridad se notifica en privado, nunca en una incidencia pública: consulte [security.bonk-os.app](https://security.bonk-os.app).",
      },
    ],
  },
];
