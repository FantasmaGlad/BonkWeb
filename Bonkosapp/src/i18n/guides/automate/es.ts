import { AUTOMATE } from "../../../data/guideCommands";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { rows, text } from "../blocks";

const RESULTS: readonly GuidePart[] = [
  {
    id: "json",
    title: "Resultados en JSON",
    blocks: [
      text(
        "En Windows y macOS, la ventana se instala sin el comando `bonk`: el script de instalación de la [página de descarga](/install/) lo añade.",
      ),
      text(
        "`--json` escribe el resultado de un comando en la salida estándar, como un solo objeto con un `schema_version`. El registro y los errores van a la salida de error.",
      ),
      AUTOMATE.list,
      text(
        "`bonk schema` lista las salidas descritas por un JSON Schema, y da el que se nombra. Este es el del resultado de una escritura:",
      ),
      AUTOMATE.schema,
    ],
  },
  {
    id: "codes",
    title: "Códigos de salida",
    blocks: [
      rows(
        ["0", "El trabajo está hecho. En una escritura, la unidad también se ha releído."],
        ["1", "La operación falló: disco no encontrado, acceso denegado, error de escritura."],
        ["2", "Argumento o ajuste no válido, o falta `--yes`."],
        ["3", "El filtro de seguridad rechazó el disco."],
        ["4", "La unidad releída difiere de la imagen."],
        ["5", "La operación se canceló."],
        ["6", "La imagen se rechazó o no se descargó: hash, formato, tamaño, red."],
      ),
      text(
        "Cada mensaje de error termina con un código estable. `bonk explain` da sus causas, su remedio y su código de salida:",
      ),
      AUTOMATE.explain,
      text(
        "Bonk en sí nunca hace preguntas: sin `--yes`, no escribe nada y termina con el código 2. El sistema puede pedir permiso para escribir, y el script espera entonces la respuesta: `--elevate never` lo evita.",
      ),
    ],
  },
];

const SAFETY: readonly GuidePart[] = [
  {
    id: "hash",
    title: "Exigir un hash",
    blocks: [
      text(
        "Con un hash, Bonk comprueba el archivo antes de tocar la unidad, y lo rechaza con E3005 cuando difiere. El resultado dice entonces `sha256_checked`: true.",
      ),
      AUTOMATE.hash,
      AUTOMATE.sums,
      text(
        "`--image <ID>` toma el enlace y el hash del catálogo firmado. Una dirección https:// exige un hash; un archivo local no lo exige, y un script da uno cada vez.",
      ),
    ],
  },
  {
    id: "rehearse",
    title: "Ensayar sin unidad",
    blocks: [
      text(
        "`--dry-run` encuentra el disco, aplica el filtro de seguridad, analiza la imagen y da el plan. No escribe nada en la unidad, pero descarga la imagen:",
      ),
      AUTOMATE.dryRun,
      text(
        "`--simulate` escribe en un archivo en lugar de un disco, con los mismos pasos, el mismo resultado y los mismos códigos de salida:",
      ),
      AUTOMATE.simulate,
      text(
        "Un informe hecho en otro equipo reproduce su lista de discos. `--fixture` admite lecturas, `--dry-run` y `--simulate`, y rechaza cualquier escritura en un disco:",
      ),
      AUTOMATE.capture,
      AUTOMATE.replay,
    ],
  },
];

const FOLLOW: readonly GuidePart[] = [
  {
    id: "progress",
    title: "Seguir una escritura",
    blocks: [
      text("`--progress json` escribe un evento JSON por línea en la salida estándar:"),
      AUTOMATE.progress,
      rows(
        [
          "`progress`",
          "`phase` es `download`, `source`, `authorize`, `write`, `flush` o `verify`. `bytes_done` crece hasta `bytes_total`, que es `null` cuando el tamaño se desconoce.",
        ],
        [
          "`result`",
          "Última línea de una escritura que termina bien: el mismo objeto que `--json`.",
        ],
        ["`error`", "Última línea de una escritura que falla: el código y el mensaje."],
      ),
    ],
  },
  {
    id: "serve",
    title: "Manejar Bonk desde un programa",
    blocks: [
      text(
        "`bonk serve` lee una petición JSON por línea en la entrada estándar, y responde en la salida estándar con el mismo `id`. Primero envía un evento `ready` con su versión. Esta petición lista los métodos:",
      ),
      AUTOMATE.serve,
      text(
        "`disk.write` recibe las opciones del comando en `params`, y envía los mismos eventos de progreso, cada uno con su `request_id`. Solo se ejecuta una escritura a la vez: una segunda petición se rechaza con E6001, y `cancel` detiene la primera. `watch.start` anuncia las unidades que se conectan o se retiran.",
      ),
      text(
        "Mantenga abierta la entrada estándar hasta la respuesta: cerrarla cancela la escritura en curso y termina el servicio.",
      ),
    ],
  },
  {
    id: "rights",
    title: "Permiso para escribir",
    blocks: [
      text(
        "Cada escritura pide permiso al sistema, y una petición sin respuesta deja el script en espera. `--elevate never` falla con E4004 en lugar de pedirlo. Con `write-many.sh`, pueden aparecer varias peticiones a la vez, una por unidad. En Linux y FreeBSD, un script iniciado como root con sudo o doas no recibe esa petición.",
      ),
    ],
  },
];

const SERIES: GuidePart = {
  id: "script",
  title: "Escribir varias unidades",
  blocks: [
    text(
      "Conecte las unidades y lea la lista. Copie en `drives.txt` el identificador de cada unidad que se borrará, uno por línea:",
    ),
    AUTOMATE.disks,
    text(
      "Nunca llene este archivo con la lista completa: una unidad personal conectada ese día también se borraría. El script no tiene ninguna opción para todas las unidades.",
    ),
    text(
      "`write-many.sh` necesita un shell POSIX, como el `sh` de Linux. Recibe el identificador de una imagen del catálogo, el archivo y el número de unidades que se escriben a la vez, de 1 a 99. Rechaza un identificador ausente o repetido, después descarga la imagen y la comprueba, todo ello antes de la primera escritura.",
    ),
    text(
      "Dos unidades con el mismo número de serie pueden tener el mismo identificador. El script rechaza un identificador que aparece dos veces en la lista de unidades, al principio y de nuevo antes de cada escritura: desconecte la otra unidad.",
    ),
    AUTOMATE.script,
    AUTOMATE.run,
    text(
      "Cada unidad tiene su propio `bonk` y su propio archivo en la carpeta `results-` del día, cuya última línea es el resultado o el error, salvo si la escritura se detuvo. `written.txt`, en la misma carpeta, enumera las unidades escritas y releídas. El script escribe todas las unidades de la lista y termina con 0 cuando cada una se ha escrito y releído, o con 1 cuando al menos una ha fallado.",
    ),
    text(
      "Tras Ctrl+C, el script detiene las escrituras en curso, no empieza ninguna otra, espera a que terminen y acaba con 130. Una unidad cuya escritura se detuvo no se puede usar: escríbala de nuevo.",
    ),
    text(
      "Las unidades de un mismo concentrador comparten su velocidad: más unidades a la vez no siempre terminan antes. Etiquete una unidad solo cuando su línea diga que se ha escrito y releído.",
    ),
  ],
};

export const automateEs: GuidePageText = {
  title: "Escribir unidades USB desde un script, una o varias | Bonk",
  description:
    "Resultados JSON, códigos de salida, hash obligatorio, ensayos, discos simulados, progreso, el protocolo de bonk serve y un script que escribe varias unidades USB.",
  intro:
    "El comando `bonk` no hace preguntas, da sus resultados en JSON y termina con un código estable. Esta página reúne aquello en lo que un script puede confiar y, después, un script que escribe las unidades de una lista leída antes.",
  parts: [...RESULTS, ...SAFETY, ...FOLLOW, SERIES],
};
