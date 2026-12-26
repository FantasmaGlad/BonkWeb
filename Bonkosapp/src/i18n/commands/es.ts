export const commandTextsEs: Record<string, string> = {
  "Allows non-system internal disks (stronger warning)":
    "Permite los discos internos que no son del sistema (advertencia más fuerte)",
  "Also offers non-system internal disks (stronger warning)":
    "Ofrece también los discos internos que no son del sistema (advertencia más fuerte)",
  "Also shows disks that are excluded or hidden, with the reason":
    "Muestra también los discos excluidos u ocultos, con el motivo",
  "Also writes the log to this file (appends)":
    "Escribe también el registro en este archivo (lo añade al final)",
  "Burn speed as a multiple of the 1x speed of the disc, 4 for 4x; by default the drive chooses":
    "Velocidad de grabación como múltiplo de la velocidad 1x del disco, 4 para 4x; por defecto la elige la unidad",
  "Burns N discs: after each one is read back, the tray opens and the burn waits for the next blank disc [default: 1]":
    "Graba N discos: después de releer cada uno, la bandeja se abre y la grabación espera el siguiente disco virgen [valor por defecto: 1]",
  "Burns a catalog image even when it is not a disc image: its bytes are burned as a file, and the disc may not start; refused with a file":
    "Graba una imagen del catálogo aunque no sea una imagen de disco: sus bytes se graban como un archivo, y es posible que el disco no arranque; se rechaza con un archivo",
  "Burns an image to a blank CD, DVD or BD, then reads it back":
    "Graba una imagen en un CD, DVD o BD virgen y luego lo relee",
  "Burns with the laser off: the drive runs the whole burn and writes nothing; takes a blank CD-R, CD-RW or DVD-R, without --erase and for a single copy":
    "Graba con el láser apagado: la unidad realiza toda la grabación sin escribir nada; acepta un CD-R, CD-RW o DVD-R virgen, sin --erase y para una sola copia",
  "Catalog address (`BONK_CATALOG_URL`); its signature is checked wherever it comes from; refused with a file":
    "Dirección del catálogo (`BONK_CATALOG_URL`); su firma se comprueba venga de donde venga; se rechaza con un archivo",
  "Catalog address; its signature is checked wherever it comes from":
    "Dirección del catálogo; su firma se comprueba venga de donde venga",
  "Compares a disk, or the disc in an optical drive, with an image, without writing anything":
    "Compara un disco, o el disco de una unidad óptica, con una imagen, sin escribir nada",
  "Confirms like --yes, and allows an internal disk admitted by --show-internal, without asking. Never a system disk: the safety filter always wins":
    "Confirma como --yes, y permite un disco interno admitido por --show-internal, sin preguntar. Nunca un disco del sistema: el filtro de seguridad siempre prevalece",
  "Confirms the burn: without --yes, Bonk does nothing (it never asks)":
    "Confirma la grabación: sin --yes, Bonk no hace nada (nunca pregunta)",
  "Confirms the repair": "Confirma la reparación",
  "Confirms the write: without --yes or --force, Bonk does nothing (it never asks)":
    "Confirma la escritura: sin --yes ni --force, Bonk no hace nada (nunca pregunta)",
  "Describes the burn without writing to the disc":
    "Describe la grabación sin escribir en el disco",
  "Describes what would be done, without writing to the drive; a URL is still downloaded to the cache, as the analysis needs the image":
    "Describe lo que se haría, sin escribir en la unidad; una dirección se descarga igualmente en la caché, porque el análisis necesita la imagen",
  "Detailed log (-v), then very detailed (-vv), on standard error":
    "Registro detallado (-v), y muy detallado (-vv), en la salida de error estándar",
  "Does not read the disc back after burning": "No relee el disco después de grabar",
  "Does not read the drive back after a raw write; a Windows drive is always read back file by file":
    "No relee la unidad tras una escritura en bruto; una unidad de Windows se relee siempre archivo a archivo",
  "Does not repair the backup GPT after writing": "No repara la GPT de respaldo tras la escritura",
  "Download directory": "Carpeta de descargas",
  "Downloads folder; by default the user's cache folder":
    "Carpeta de descargas; por defecto, la carpeta de caché del usuario",
  "Downloads folder; by default the user's cache folder; refused with a file":
    "Carpeta de descargas; por defecto, la carpeta de caché del usuario; se rechaza con un archivo",
  "Erases a rewritable disc that holds data, then burns it":
    "Borra un disco regrabable que contiene datos y luego lo graba",
  "Evaluates the disk in test mode: virtual disks allowed":
    "Evalúa el disco en modo de prueba: se permiten los discos virtuales",
  "Evaluates the disk, also offering non-system internal disks":
    "Evalúa el disco ofreciendo también los discos internos que no son del sistema",
  "File to take as the image in a zip or 7z archive that holds several":
    "Archivo que tomar como imagen en un archivo zip o 7z que contiene varias",
  "Folder of the catalog copy; by default the user's cache folder; refused with a file":
    "Carpeta de la copia del catálogo; por defecto, la carpeta de caché del usuario; se rechaza con un archivo",
  "Image file to burn; --image takes one from the catalog instead":
    "Archivo de imagen que grabar; --image toma una del catálogo en su lugar",
  "Image of the signed catalog (`bonk catalog list`): downloaded into the cache, checked, then burned; an image larger than the disc is refused before the download":
    "Imagen del catálogo firmado (`bonk catalog list`): se descarga en la caché, se comprueba y luego se graba; una imagen más grande que el disco se rechaza antes de la descarga",
  "Image of the signed catalog (`bonk catalog list`): the disc in an optical drive is compared with its signed size and SHA-256, and nothing is downloaded":
    "Imagen del catálogo firmado (`bonk catalog list`): el disco de una unidad óptica se compara con su tamaño y su SHA-256 firmados, y no se descarga nada",
  "Image to write: a file (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; the format is detected from its content) or an https:// URL to download (http:// only on this computer: localhost, 127.0.0.1, [::1]), with its checksum":
    "Imagen que escribir: un archivo (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; el formato se detecta por su contenido) o una dirección https:// que descargar (http:// solo en este equipo: localhost, 127.0.0.1, [::1]), con su hash",
  "JSON output, for scripts": "Salida JSON, para scripts",
  "Keeps one architecture, as the catalog names it (x86_64, aarch64, i686, riscv64)":
    "Conserva una arquitectura, tal como la nombra el catálogo (x86_64, aarch64, i686, riscv64)",
  "Keeps one base of the catalog (debian, arch)": "Conserva una base del catálogo (debian, arch)",
  "Keeps one desktop (gnome, kde, none)": "Conserva un escritorio (gnome, kde, none)",
  "Keeps one life cycle: lts, stable, end_of_life, archive":
    "Conserva un ciclo de vida: lts, stable, end_of_life, archive",
  "Keeps one medium (usb, sd, optical)": "Conserva un soporte (usb, sd, optical)",
  "Keeps one system (ubuntu)": "Conserva un solo sistema (ubuntu)",
  "Keeps one usage category of the catalog (office, server)":
    "Conserva una categoría de uso del catálogo (office, server)",
  "Keeps only the result: no automatic progress line (`--progress json` still applies), and only errors in the log":
    "Conserva solo el resultado: sin línea de progreso automática (`--progress json` sigue aplicándose), y solo los errores en el registro",
  "Keeps the images that start from this disk, or that burn to the disc of this optical drive and fit on it (identifiers: `bonk list`)":
    "Conserva las imágenes que arrancan desde este disco, o que se graban en el disco de esta unidad óptica y caben en él (identificadores: `bonk list`)",
  "Keeps the images whose system or image name holds every word, any case or accent (kubuntu)":
    "Conserva las imágenes cuyo sistema o nombre contiene todas las palabras, sin distinguir mayúsculas ni acentos (kubuntu)",
  "Lists kept images, unfinished downloads included":
    "Lista las imágenes guardadas, incluidas las descargas sin terminar",
  "Lists the disks Bonk can write to, then, on Linux and in Termux, the optical drives with the disc each one holds (read only)":
    "Lista los discos en los que Bonk puede escribir y, en Linux y en Termux, las unidades ópticas con el disco que contiene cada una (solo lectura)",
  "Lists the images of the signed catalog": "Lista las imágenes del catálogo firmado",
  "Log format: text, or one JSON event per line [possible values: text, json]":
    "Formato del registro: texto, o un evento JSON por línea [valores posibles: text, json]",
  "Logs each block access (offset, duration, checksum), `=metadata` by default; `=data` adds the first bytes, for an image file only":
    "Registra cada acceso a los bloques (posición, duración, suma), `=metadata` por defecto; `=data` añade los primeros bytes, solo para un archivo de imagen",
  "Missing rights to unmount the disc: auto (asks the system) or never (the caller's rights only)":
    "Derechos que faltan para desmontar el disco: auto (los pide al sistema) o never (solo los derechos de quien lanza el comando)",
  "Missing rights: auto (asks the system) or never (the caller's rights only)":
    "Derechos que faltan: auto (los pide al sistema) o never (solo los derechos de quien lanza el comando)",
  "Name to keep a downloaded address under, when the address does not end with it (a share link)":
    "Nombre con el que guardar una dirección descargada, cuando la dirección no termina en él (un enlace para compartir)",
  "Never opens the window: without a command, shows help and fails, for scripts":
    "Nunca abre la ventana: sin comando, muestra la ayuda y falla, para scripts",
  "No color in the help and usage errors": "Sin color en la ayuda ni en los errores de uso",
  "Order: system, released, name, size": "Orden: system, released, name, size",
  "Partition table of a Windows drive: mbr boots in BIOS and UEFI (up to 2 TiB), gpt in UEFI only [default: mbr] [possible values: gpt, mbr]":
    "Tabla de particiones de una unidad de Windows: mbr arranca en BIOS y UEFI (hasta 2 TiB), gpt solo en UEFI [valor por defecto: mbr] [valores posibles: gpt, mbr]",
  "Progress: auto, json (one event per line) or none":
    "Progreso: auto, json (un evento por línea) o none",
  "Published SHA-256 checksum of this file: checked before burning":
    "Hash SHA-256 publicado de este archivo: se comprueba antes de grabar",
  "Published SHA-256 checksum of this file: checked before touching the drive":
    "Hash SHA-256 publicado de este archivo: se comprueba antes de tocar la unidad",
  "Published checksum file (SHA256SUMS), path or https:// URL: the checksum is looked up by image name":
    "Archivo de hashes publicado (SHA256SUMS), ruta o dirección https://: el hash se busca por el nombre de la imagen",
  "Reference image; required for a disk, replaced by --image for a disc of the catalog":
    "Imagen de referencia; obligatoria para un disco, sustituida por --image para un disco óptico del catálogo",
  "Removes kept images, or only the one with the given hash; a URL will be downloaded again at the next write":
    "Elimina las imágenes guardadas, o solo la que tiene el hash indicado; una dirección se descargará de nuevo en la próxima escritura",
  "Repairs the GPT of a disk or image": "Repara la GPT de un disco o de una imagen",
  "Replays a captured listing (`bonk diagnose --capture`) instead of reading this system: reading, `--dry-run` and `--simulate` only, never writes to a disk":
    "Reproduce una enumeración capturada (`bonk diagnose --capture`) en lugar de leer este sistema: solo lectura, `--dry-run` y `--simulate`, nunca escribe en un disco",
  "Result as JSON": "Resultado en JSON",
  "SHA-256 of the one image to remove; without it, all are removed":
    "SHA-256 de la única imagen que eliminar; sin él, se eliminan todas",
  "Says what would be removed, without removing anything":
    "Indica qué se eliminaría, sin eliminar nada",
  "Says whether anything needs repair, without writing anything":
    "Indica si algo necesita reparación, sin escribir nada",
  "Sends all network traffic through this proxy instead of the `proxy` setting (`BONK_PROXY`, `bonk config set proxy`): socks5h://, http:// or https://, user:password@ allowed; socks5h:// for Tor. Never falls back to a direct connection":
    "Envía todo el tráfico de red a través de este proxy en lugar del ajuste `proxy` (`BONK_PROXY`, `bonk config set proxy`): socks5h://, http:// o https://, se admite user:password@; socks5h:// para Tor. Nunca recurre a una conexión directa",
  "Shows each step and the end in the system's notifications (Linux, Windows)":
    "Muestra cada paso y el final en las notificaciones del sistema (Linux, Windows)",
  "Shows the details of a disk (read only)": "Muestra los detalles de un disco (solo lectura)",
  "Size of the target image created by --simulate (decimal or 0x...); by default the source image's size when raw":
    "Tamaño de la imagen de destino que crea --simulate (decimal o 0x...); por defecto, el de la imagen de origen cuando es en bruto",
  "Stable disk identifier (see `bonk list --all`), its path (`/dev/sdb`), an image file or its https:// address":
    "Identificador estable del disco (véase `bonk list --all`), su ruta (`/dev/sdb`), un archivo de imagen o su dirección https://",
  "Stable disk identifier (see `bonk list`); with --simulate, path of the target image file":
    "Identificador estable del disco (véase `bonk list`); con --simulate, ruta del archivo de imagen de destino",
  "Stable identifier of the disk or of the optical drive (see `bonk list`); with --simulate, path of the target image file":
    "Identificador estable del disco o de la unidad óptica (véase `bonk list`); con --simulate, ruta del archivo de imagen de destino",
  "Stable identifier of the optical drive (see `bonk list`)":
    "Identificador estable de la unidad óptica (véase `bonk list`)",
  "Test mode: allows virtual disks": "Modo de prueba: permite discos virtuales",
  "Test mode: allows virtual disks (loop, zram, virtual machine)":
    "Modo de prueba: permite discos virtuales (loop, zram, máquina virtual)",
  "The target is an image file (created if missing, with --size), not a disk: replays the operation without hardware":
    "El destino es un archivo de imagen (se crea si falta, con --size), no un disco: reproduce la operación sin hardware",
  "Writes a catalog image even where it does not start from a drive: its bytes are written as they are, and the drive may not start; refused with a file":
    "Escribe una imagen del catálogo aunque no arranque desde una unidad: sus bytes se escriben tal cual, y es posible que la unidad no arranque; se rechaza con un archivo",
  "Writes an image of the signed catalog (bonk catalog list): link and hash come from it":
    "Escribe una imagen del catálogo firmado (bonk catalog list): el enlace y el hash proceden de él",
  "Writes an image to a disk, then verifies it (`--simulate`: to an image file)":
    "Escribe una imagen en un disco y luego la verifica (`--simulate`: en un archivo de imagen)",
  "auto: analyzes the image, extracts a Windows ISO and refuses what would not boot; raw: writes the bytes as they are; extract: requires a Windows ISO; hybrid: makes a DVD-only ISO start from the drive":
    "auto: analiza la imagen, extrae una ISO de Windows y rechaza lo que no arrancaría; raw: escribe los bytes tal cual; extract: exige una ISO de Windows; hybrid: hace que una ISO solo para DVD arranque desde la unidad",
};
