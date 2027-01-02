import { figureEn } from "../../../data/figures/en";
import { RETAIL_PAGE, REVOCATION_PAGE, WINDOWS } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const windowsEs: GuidePageText = {
  title: "Crear un USB de Windows 11 desde Linux o un Mac | Bonk",
  description:
    "Convertir una ISO de Windows 11, LTSC o Server en una unidad de instalación desde Linux o macOS: MBR o GPT, Secure Boot, install.wim de más de 4 GiB, script.",
  intro:
    "Bonk extrae la ISO de Windows en una unidad USB que inicia el instalador, desde Linux o macOS igual que desde Windows. No basta con copiar los bytes de esta ISO: Microsoft la hace para DVD, y una unidad así no arranca.",
  parts: [
    {
      id: "need",
      title: "Qué hace falta",
      blocks: [
        text(
          "Bonk, desde la [página de descarga](/install/). En macOS, la ventana está en el .dmg, y la línea de comandos procede de Homebrew o del script de instalación.",
        ),
        text(
          "Una unidad más grande que la ISO: 16 GB cuando la ISO supera los 8 GB, como algunas recientes. La escritura borra toda la unidad.",
        ),
        text("Una ISO de Windows, comercial o de evaluación."),
      ],
    },
    {
      id: "iso",
      title: "Qué ISO elegir",
      blocks: [
        rows(
          [
            "Comercial",
            `La ISO de Windows 11 de la [página de Microsoft](${RETAIL_PAGE}), para procesadores x64. Contiene varias ediciones, y la clave de producto elige una. La misma página da su SHA-256 por idioma.`,
          ],
          [
            "Evaluación",
            "Windows 11 Enterprise y LTSC durante 90 días, Windows Server durante 180 días. El catálogo tiene sus enlaces, así que Bonk las descarga por sí mismo.",
          ],
        ),
        text(
          "La [página de Windows](/images/windows/) lista las imágenes del catálogo con su SHA-256.",
        ),
      ],
    },
    {
      id: "window",
      title: "Escribir la unidad con la ventana",
      blocks: [
        steps(
          "Conecte la unidad y abra Bonk. En macOS, permita el acceso a los volúmenes extraíbles cuando el sistema lo pida.",
          'Seleccione la unidad. Para una evaluación, elija Windows en el menú del catálogo. Para una ISO comercial, abra "Other image or options...", elija el archivo y pegue su SHA-256.',
        ),
        figure(
          figureEn("windows-system"),
          "La lista de sistemas abierta con la búsqueda windows: evaluaciones de Windows Server y de Windows 11 LTSC, cada una con su duración.",
          "Para una evaluación: escriba `windows` y elija la línea de la edición.",
        ),
        figure(
          figureEn("windows-file"),
          "Las opciones abiertas: el campo de la ruta de la ISO, el de su SHA-256 y la casilla de la unidad de Windows, marcada, para una tabla MBR.",
          'Para una ISO comercial: "Choose the image..." abre el archivo, y su SHA-256 va en el segundo campo.',
        ),
        stepsFrom(
          3,
          'Deje marcada la casilla "Windows drive: MBR table", salvo que el equipo necesite GPT.',
          'Elija "Write and erase this disk" y acepte la autorización que pide el sistema.',
        ),
      ],
    },
    {
      id: "command-line",
      title: "Escribirla desde la línea de comandos",
      blocks: [
        text("Anote el identificador de la unidad y escriba la ISO con su hash publicado:"),
        WINDOWS.disks,
        WINDOWS.write,
        text("Para una evaluación, tome su identificador del catálogo:"),
        WINDOWS.evaluations,
        WINDOWS.image,
        text(
          "Bonk reconoce una ISO de Windows por su contenido y la extrae sin ninguna opción. `--mode extract` lo exige: cualquier otra imagen se rechaza entonces.",
        ),
      ],
    },
    {
      id: "table",
      title: "MBR o GPT",
      blocks: [
        rows(
          [
            "MBR",
            "La opción por defecto. La unidad arranca en UEFI y en BIOS, hasta 2 TiB. Una imagen ARM64 arranca solo en UEFI.",
          ],
          [
            "GPT",
            "La unidad arranca solo en UEFI. Desmarque la casilla en la ventana, o indique `--table gpt`.",
          ],
        ),
        text(
          "Esta elección se refiere a la unidad de instalación. La tabla del disco interno la decide el instalador de Windows.",
        ),
      ],
    },
    {
      id: "large-file",
      title: "Un install.wim de más de 4 GiB",
      blocks: [
        text(
          "Bonk formatea la unidad en FAT32, que no admite ningún archivo de 4 GiB o más. Un `install.wim` más grande se divide en `install.swm`, `install2.swm` y así sucesivamente, un formato que lee el instalador de Windows. Los datos se copian sin volver a comprimirlos, y cada archivo se relee.",
        ),
        text(
          "Un `install.esd` sólido de 4 GiB o más no puede dividirse así: la ISO se rechaza con E3002. La ISO de Microsoft del mismo Windows lo evita.",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot",
      blocks: [
        text(
          "Secure Boot puede seguir activado: el cargador de arranque de la ISO se copia sin cambios, con la firma de Microsoft. Bonk nombra su certificado al final de la escritura, y en el campo `secure_boot` del resultado JSON.",
        ),
        text(
          `En tres casos el equipo rechaza el cargador de arranque. Un cargador firmado con Microsoft Windows Production PCA 2011 no arranca en un PC que haya revocado este certificado. Un cargador firmado con Windows UEFI CA 2023 no arranca en un PC cuyo firmware no conozca este certificado. Un cargador más antiguo que la versión mínima registrada en el firmware (SVN) tampoco arranca, aunque esté firmado con Windows UEFI CA 2023: consulte la [página de Microsoft](${REVOCATION_PAGE}). En los dos primeros casos, elija una ISO cuyo cargador lleve el otro certificado, o desactive Secure Boot durante la instalación; en el tercero, elija una ISO más reciente.`,
        ),
        text(
          "En un PC donde BitLocker cifra Windows, suspenda BitLocker antes de desactivar Secure Boot y tenga a mano la clave de recuperación: Windows puede pedirla tras un cambio de Secure Boot.",
        ),
      ],
    },
    {
      id: "result",
      title: "Resultado esperado",
      blocks: [
        text(
          "Bonk da el tamaño escrito, indica que cada archivo se ha releído y verificado, y nombra el firmware en el que arranca la unidad. Iniciado desde la unidad, el equipo muestra el instalador de Windows.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Qué puede fallar",
      blocks: [
        rows(
          [
            "`E3005`",
            "El hash difiere del indicado: no se ha escrito nada. Microsoft da un hash por cada idioma.",
          ],
          ["`E3006`", "Con `--mode extract`, el archivo no es una ISO de instalación de Windows."],
          ["`E3003`", "La unidad es demasiado pequeña para los archivos de la ISO."],
          ["`E2004`", "Falta `--yes`: Bonk no escribe nada y nunca hace preguntas."],
          [
            "`E4004`",
            "El sistema no autorizó el acceso a la unidad. Ejecute de nuevo el comando y acepte la petición.",
          ],
          [
            "`E4002`",
            "Un archivo releído difiere de la ISO. Cambie de puerto o de lector y, después, cambie de unidad.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "En un script",
      blocks: [
        text(
          "`windows-usb.sh` recibe la unidad, la ISO y su SHA-256. Termina con el código de Bonk: 0 cuando la unidad se ha escrito y releído; si no, la clase que indica `bonk explain`. El resultado JSON contiene la tabla, el firmware, el certificado y el número de partes de `install.wim` en `wim_parts`.",
        ),
        WINDOWS.script,
        WINDOWS.run,
      ],
    },
  ],
};
