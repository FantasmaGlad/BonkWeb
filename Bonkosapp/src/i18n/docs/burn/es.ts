import { TERMUX_BURN, TERMUX_DEVICES } from "../../../data/termux";
import type { Guide } from "../../../types/guide";

export const burnEs: Guide = {
  id: "burn",
  title: "Grabar un CD, DVD o BD",
  summary: "En Linux, y en Android con un grabador USB.",
  blocks: [
    {
      kind: "text",
      text: "Bonk graba una imagen en un disco, después relee el disco y lo compara con la imagen. Linux lo hace en la ventana y en la línea de comandos, Android en la aplicación Bonk y en Termux. Una grabación interrumpida deja inutilizable un disco de una sola escritura.",
    },
    {
      kind: "steps",
      items: [
        "Inserte el disco y abra Bonk. La ventana muestra los grabadores después de los discos, cada uno con el disco que contiene; la aplicación muestra el grabador USB en cuanto Android le da acceso.",
        'Seleccione el grabador y elija un sistema en el menú del catálogo, que conserva las imágenes que caben en el disco. Para un archivo de este dispositivo, abra "Other image or options..." en su lugar; una dirección https:// se rechaza.',
        'Lea el resumen y la advertencia. El botón "Burn this disc" se activa tres segundos después de elegir la imagen.',
        "Bonk graba el disco y después lo relee.",
      ],
    },
    {
      kind: "text",
      text: "En la línea de comandos, `bonk list` muestra las unidades ópticas después de los discos, con el tipo, el estado y el nombre del volumen del disco que contiene cada una. Anote el identificador estable del suyo, que aparece abajo como `<DRIVE>`. `--image` descarga una imagen del catálogo, la comprueba y después la graba:",
    },
    { kind: "command", value: "bonk burn <DRIVE> --image <ID> --yes" },
    {
      kind: "text",
      text: "También funciona un archivo, comprobado contra su hash publicado antes de grabar:",
    },
    { kind: "command", value: "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes" },
    {
      kind: "text",
      text: "Sin `--yes`, Bonk no graba nada. `--dry-run` comprueba la unidad, el disco y la imagen, sin escribir.",
    },
    {
      kind: "text",
      text: "`--erase` borra un CD-RW o DVD-RW regrabable que contiene datos, y después lo graba. Los DVD+RW, DVD-RAM, BD-RE y DVD-RW en modo de sobrescritura restringida se sobrescriben sin esta opción.",
    },
    {
      kind: "text",
      text: "`--test` ejecuta la grabación completa con el láser apagado y no escribe nada. Necesita un CD-R, CD-RW o DVD-R vacío, para una sola copia y sin `--erase`.",
    },
    {
      kind: "text",
      text: "`--speed 4` pide a la unidad 4x; sin esta opción, la unidad elige. `--copies 3` graba tres discos: tras cada uno, la bandeja se abre y Bonk espera el siguiente disco vacío. `--no-verify` omite la relectura.",
    },
    {
      kind: "text",
      text: 'La ventana y la aplicación muestran la casilla de borrado en el panel de grabación, y las demás opciones en "Other image or options...".',
    },
    {
      kind: "text",
      text: "En Termux, `termux-usb` da la ruta del grabador y después ejecuta Bonk con acceso a él:",
    },
    { kind: "command", value: TERMUX_DEVICES },
    { kind: "command", value: TERMUX_BURN },
    {
      kind: "text",
      text: "Termux no mantiene el teléfono despierto: ejecute `termux-wake-lock` antes de la grabación y `termux-wake-unlock` después.",
    },
    {
      kind: "text",
      text: "Se rechaza antes de escribir: una unidad sin disco, un disco prensado o un tipo que Bonk no graba, un disco ya grabado, un disco regrabable con datos sin `--erase` (E2006), y una imagen mayor que el disco (E3003). También se rechaza una imagen del catálogo que no es una imagen de disco; `--anyway` graba sus bytes como un archivo, y es posible que el disco no arranque.",
    },
  ],
};
