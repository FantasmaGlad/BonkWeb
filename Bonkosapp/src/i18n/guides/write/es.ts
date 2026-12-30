import { figureEn } from "../../../data/figures/en";
import {
  ADVANCED_STARTUP_PAGE,
  NOVO_PAGE,
  OPEN_APP_PAGE,
  SECURE_BOOT_PAGE,
  THIRD_PARTY_CA_PAGE,
} from "../../../data/makerPages";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { bootKeys, figure, rows, steps, text } from "../blocks";

const PREPARE: readonly GuidePart[] = [
  {
    id: "need",
    title: "Antes de empezar",
    blocks: [
      text(
        "Una unidad USB al menos tan grande como el sistema: 8 GB bastan para la mayoría, 16 GB para casi todos, incluido un Windows reciente. La escritura borra toda la unidad: copie antes sus archivos en otro lugar.",
      ),
      text(
        "Un equipo con conexión de red. Bonk descarga el sistema desde su editor y lo comprueba.",
      ),
    ],
  },
  {
    id: "install",
    title: "1. Instalar Bonk",
    blocks: [
      text(
        "Abra la [página de descarga](/install/) en este equipo, tome el archivo de su sistema y ábralo.",
      ),
      rows(
        [
          "Windows",
          "Abra el archivo .exe y busque Bonk en el menú Inicio. SmartScreen puede retener un archivo que ve pocas veces: sus detalles muestran el botón que lo ejecuta de todos modos.",
        ],
        [
          "macOS",
          `Abra el archivo .dmg y arrastre Bonk a la carpeta Aplicaciones. Si macOS lo retiene la primera vez, autorícelo en los ajustes del sistema, en Privacidad y seguridad ([página de Apple](${OPEN_APP_PAGE})).`,
        ],
        [
          "Linux",
          "Abra el archivo .deb o .rpm, o escriba el comando que la página da para su gestor de paquetes.",
        ],
        [
          "Android",
          "Un teléfono también escribe la unidad: consulte la [página sobre Android](/docs/bootable-usb-android/).",
        ],
      ),
      text(
        "Autorice únicamente archivos que procedan de este sitio. La guía explica cómo [comprobar su firma](/docs/#release).",
      ),
    ],
  },
];

const CHOOSE: readonly GuidePart[] = [
  {
    id: "drive",
    title: "2. Elegir la unidad",
    blocks: [
      text(
        "Desconecte antes las demás unidades USB y los discos externos. Conecte la unidad, abra Bonk y seleccione la unidad en la lista.",
      ),
      figure(
        figureEn("write-drive"),
        "La ventana de Bonk: una unidad USB de 15.7 GB en la lista, seleccionada, con su nombre y su tamaño.",
        "Seleccione la línea cuyo nombre y tamaño son los de la unidad.",
      ),
      rows(
        [
          "Qué aparece",
          'El panel "WRITE AN IMAGE TO THIS DISK" se abre junto a la lista. El disco del sistema nunca se ofrece.',
        ],
        [
          "Varias unidades en la lista",
          "Desconecte la correcta: su línea desaparece en unos segundos. Vuelva a conectarla y seleccione la línea que reaparece.",
        ],
        [
          "Dos unidades idénticas",
          "Conecte solo la que se va a borrar: la lista muestra el mismo nombre y el mismo tamaño para ambas.",
        ],
        [
          "Ninguna unidad en la lista",
          "Pruebe otro puerto del equipo, sin concentrador. En macOS, permita el acceso a los volúmenes extraíbles.",
        ],
      ),
    ],
  },
  {
    id: "system",
    title: "3. Elegir el sistema",
    blocks: [
      text(
        'Abra "Choose a system...", escriba un nombre y elija una línea. En la captura, `netinst` encuentra los instaladores de Debian. La búsqueda de la ventana no lee la versión: escriba `debian`, no `Debian 13`.',
      ),
      figure(
        figureEn("write-system"),
        'La lista de sistemas abierta: "netinst" en el campo de búsqueda y las imágenes que coinciden, cada una con su nombre y su versión.',
        'Para un PC con procesador Intel o AMD, elija aquí "Debian 13.8.0 netinst", no la primera línea.',
      ),
      rows(
        [
          "Qué línea elegir",
          "Para un PC con procesador Intel o AMD, una línea sin nombre de procesador. Descarte las líneas `mac-netinst`: no llevan nombre de procesador, pero no arrancan en todos los PC. `aarch64` es para equipos ARM64, `riscv64` para RISC-V, `i686` para PC de 32 bits.",
        ],
        [
          "Qué significa `netinst`",
          "Un instalador que obtiene el resto del sistema de la red durante la instalación.",
        ],
        [
          "La lista queda vacía",
          "Acorte la búsqueda. Si no aparece ningún sistema, el equipo no llega a la red.",
        ],
      ),
    ],
  },
  {
    id: "summary",
    title: "4. Leer el resumen",
    blocks: [
      text(
        "Compruebe la imagen y después el disco que se borrará: su nombre y su tamaño deben ser los de la unidad.",
      ),
      figure(
        figureEn("write-summary"),
        "El resumen: el disco que se borrará, la advertencia de que se perderán todos sus datos y el botón activo que inicia la escritura.",
        "Última comprobación: después del botón, los archivos de esta unidad se pierden.",
      ),
      rows(
        [
          "Qué aparece",
          'El botón "Write and erase this disk" cuenta tres segundos y después queda disponible.',
        ],
        [
          "No es la unidad correcta",
          "Seleccione otra línea de la lista. No se escribe nada antes del botón.",
        ],
        [
          "Una línea sobre Secure Boot",
          "Indica qué PC aceptan esta unidad. La última parte de esta página dice qué hacer si alguno la rechaza.",
        ],
      ),
    ],
  },
];

const WRITE: readonly GuidePart[] = [
  {
    id: "write",
    title: "5. Escribir",
    blocks: [
      text(
        'Elija "Write and erase this disk". El sistema protege los discos y puede pedirle su contraseña: Bonk necesita el permiso del sistema.',
      ),
      figure(
        figureEn("write-progress"),
        "La escritura en curso: la cantidad escrita, el total, la velocidad y un botón para cancelar.",
        "Deje la unidad conectada mientras la barra avanza.",
      ),
      rows(
        [
          "Qué aparece",
          'Primero "Download", después "Checking the image" y después "Writing" con la cantidad escrita.',
        ],
        [
          "`E3008`",
          "La descarga se detuvo. Empiece de nuevo: continúa donde se detuvo, y la unidad está intacta.",
        ],
        ["`E4004`", "Se denegó el permiso. Empiece de nuevo y acepte la petición."],
        [
          "`E4001`",
          "La escritura se detuvo, por ejemplo porque se desconectó la unidad. Escriba de nuevo la unidad completa.",
        ],
      ),
    ],
  },
  {
    id: "check",
    title: "6. Esperar la verificación",
    blocks: [
      text(
        "Bonk relee todo lo que ha escrito, no toda la unidad, y lo compara con la imagen. No tiene que hacer nada.",
      ),
      figure(
        figureEn("write-verify"),
        "La verificación en curso: la cantidad releída, el total, la velocidad y un botón para cancelar.",
        "La escritura ha terminado, la verificación no: no desconecte la unidad.",
      ),
      rows([
        "`E4002`",
        "La unidad no contiene lo que se escribió. Escriba de nuevo en otro puerto, sin concentrador. Si el error vuelve, la unidad está gastada: use otra.",
      ]),
    ],
  },
  {
    id: "done",
    title: "7. Retirar la unidad",
    blocks: [
      text('Cuando aparezca "WRITE FINISHED", cierre el mensaje y desconecte la unidad.'),
      figure(
        figureEn("write-done"),
        "El resultado: la escritura ha terminado, la unidad se ha releído y verificado.",
        "La unidad está lista.",
      ),
      rows([
        "El equipo dice que la unidad está vacía o es ilegible",
        "Es lo esperado, y la unidad está bien. Si Windows propone formatearla, rechácelo: el formateo borraría el instalador. Consulte la página para [volver a usar la unidad para archivos](/docs/reuse-usb/).",
      ]),
    ],
  },
];

const START: readonly GuidePart[] = [
  {
    id: "boot",
    title: "8. Arrancar el PC desde la unidad",
    blocks: [
      steps(
        "Guarde su trabajo y apague el PC que recibirá el sistema.",
        "Conecte la unidad a ese PC, directamente, sin concentrador.",
        "Enciéndalo y pulse enseguida, varias veces, la tecla de su menú de arranque.",
        "En el menú, elija la unidad USB. Si dos líneas la nombran, tome la que empieza por UEFI.",
      ),
      bootKeys(
        {
          acer: ["Acer", "`F12`, una vez activado este menú en los ajustes que abre `F2`."],
          apple: ["Apple, Mac con procesador Intel", "`Option`, mantenida."],
          asusLaptop: ["ASUS, portátil", "`Esc`, mantenida antes de pulsar el botón de encendido."],
          asusBoard: ["ASUS, placa base", "`F8`."],
          dell: ["Dell", "`F12`."],
          gigabyte: ["Gigabyte, placa base", "`F12`."],
          hp: ["HP", "`Esc` y después `F9`."],
          lenovo: [
            "Lenovo",
            `\`F12\`, o \`Fn\` y \`F12\` juntas. En un IdeaPad apagado, el pequeño botón Novo abre un menú que también lleva a él ([página sobre este botón](${NOVO_PAGE})).`,
          ],
          msiBoard: ["MSI, placa base", "`F11`."],
          surface: [
            "Microsoft Surface",
            "Mantenga el botón de bajar volumen, pulse el botón de encendido y suelte el primero cuando giren unos puntos bajo el logotipo.",
          ],
        },
        "Página de {brand}",
      ),
      text(
        "Para otra marca, el manual del PC o su primera pantalla indica la tecla del menú de arranque.",
      ),
      text(
        `Sin ninguna tecla, Windows también puede reiniciarse desde un dispositivo USB: su configuración, en Sistema y después Recuperación, abre el inicio avanzado ([página de Microsoft](${ADVANCED_STARTUP_PAGE})).`,
      ),
      text(
        "El menú de arranque vale para una sola vez: el orden habitual de los discos queda como estaba. Si en cambio modificó ese orden en los ajustes del firmware, vuelva a poner primero el disco interno después de la instalación. De lo contrario, el instalador se abre de nuevo en cada arranque.",
      ),
    ],
  },
  {
    id: "refused",
    title: "Si el PC no arranca desde la unidad",
    blocks: [
      rows(
        [
          "Se abre el sistema habitual",
          "La tecla llegó tarde. Apague el PC por completo y pulse la tecla en cuanto se encienda.",
        ],
        [
          "La unidad no está en el menú",
          "Pruebe otro puerto del PC. Una unidad escrita para otro procesador tampoco aparece: compruebe la línea elegida en el punto 3.",
        ],
        [
          "Un mensaje sobre Secure Boot, o una violación de seguridad",
          `Este PC no confía en la firma del sistema. Algunos PC tienen un ajuste que acepta el certificado de terceros de Microsoft ([ejemplo de Lenovo](${THIRD_PARTY_CA_PAGE})). Si no, desactive Secure Boot durante la instalación ([página de Microsoft](${SECURE_BOOT_PAGE})) y vuelva a activarlo si el sistema instalado arranca con él.`,
        ],
      ),
      text(
        "En un PC donde BitLocker cifra Windows, suspenda BitLocker antes de cambiar Secure Boot y tenga a mano la clave de recuperación: Windows puede pedirla después.",
      ),
    ],
  },
];

export const writeEs: GuidePageText = {
  title: "Crear un USB de arranque, una imagen por paso | Bonk",
  description:
    "Una primera unidad de instalación, con una imagen por paso: elegir la unidad y el sistema, leer el resumen, escribir y arrancar el PC. Sin comandos.",
  intro:
    "De una unidad USB vacía a un PC que arranca desde ella. Cada paso da una acción, lo que aparece entonces y qué hacer cuando aparece otra cosa. No hace falta ningún comando.",
  parts: [...PREPARE, ...CHOOSE, ...WRITE, ...START],
};
