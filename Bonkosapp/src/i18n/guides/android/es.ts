import { figureEn } from "../../../data/figures/en";
import { ANDROID } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const androidEs: GuidePageText = {
  title: "Crear un USB de arranque desde un teléfono Android | Bonk",
  description:
    "Escribir una unidad de instalación de Linux o Windows desde un teléfono o una tableta Android, con un adaptador USB y sin root: la aplicación Bonk o Termux.",
  intro:
    "La aplicación Bonk escribe una imagen de arranque en una unidad USB conectada a un teléfono o una tableta Android, sin root y sin ordenador. Descarga la imagen de su editor, comprueba su SHA-256, la escribe y después relee la unidad.",
  parts: [
    {
      id: "need",
      title: "Qué hace falta",
      blocks: [
        text(
          "Android 8.0 o posterior, en un dispositivo ARM64 o x86_64 cuyo puerto USB acepte accesorios (USB host, también llamado OTG).",
        ),
        text(
          "La aplicación Bonk, desde la [página de descarga](/install/), y un adaptador si la unidad no encaja en el puerto. Una tarjeta SD se conecta con un lector USB.",
        ),
        text(
          "Una unidad al menos tan grande como la imagen. La escritura borra toda la unidad: copie primero lo que contiene.",
        ),
      ],
    },
    {
      id: "app",
      title: "Escribir la unidad con la aplicación",
      blocks: [
        steps(
          "Conecte la unidad al teléfono y abra Bonk.",
          'Elija "Allow access" y acepte la petición de Android. Bonk lee únicamente las unidades autorizadas de este modo.',
          "Seleccione la unidad y elija un sistema en el menú del catálogo: el enlace y el hash vienen con él.",
        ),
        figure(
          figureEn("android-system"),
          "El catálogo de la aplicación abierto en Debian: cada imagen con su versión, un botón para descargarla y otro para escribirla.",
          'El botón "Catalog" también lleva ahí: "Write this image" elige la imagen de su tarjeta.',
        ),
        stepsFrom(
          4,
          'Para un archivo del teléfono o una dirección https://, abra en su lugar "Other image or options..." e indique el SHA-256 del editor. Una dirección lo exige.',
          'Lea el resumen y elija "Write and erase this disk". El botón queda disponible tres segundos después de elegir la imagen.',
        ),
        figure(
          figureEn("android-write"),
          "El resumen en el teléfono: la imagen, el disco que se borrará, la advertencia de que se perderán todos sus datos y el botón que inicia la escritura.",
          "El nombre y el tamaño deben ser los de la unidad conectada al teléfono.",
        ),
        stepsFrom(
          6,
          "Deje la unidad conectada hasta el resultado. Mientras tanto se puede usar otra aplicación.",
        ),
        figure(
          figureEn("android-progress"),
          "La escritura en curso en el teléfono: la cantidad escrita, la velocidad, la barra y un botón para cancelar.",
          "La unidad sigue conectada, incluso con otra aplicación abierta.",
        ),
        text(
          "Una ISO de Windows se extrae desde el teléfono igual que desde un ordenador: la página sobre la [unidad de Windows](/docs/windows-usb-linux-mac/) dice qué ISO elegir. En un Chromebook, comparta primero la unidad con Google Play Store.",
        ),
      ],
    },
    {
      id: "termux",
      title: "Escribirla desde la línea de comandos, en Termux",
      blocks: [
        text(
          "El comando `bonk` funciona en Termux sin root, con la aplicación Termux:API de la misma fuente que Termux. La [página de descarga](/install/) explica su instalación. Busque la ruta de la unidad:",
        ),
        ANDROID.devices,
        text(
          "`termux-usb` pide a Android el acceso y ejecuta Bonk con él. Anote el identificador de la unidad y escriba una imagen del catálogo, cuyo identificador `<ID>` da `bonk catalog list`:",
        ),
        ANDROID.list,
        ANDROID.write,
        text(
          "Termux no mantiene despierto el teléfono: ejecute `termux-wake-lock` antes de una escritura y `termux-wake-unlock` después.",
        ),
      ],
    },
    {
      id: "result",
      title: "Resultado esperado",
      blocks: [
        text(
          "Bonk da el tamaño escrito e indica que la unidad se ha releído y verificado. Conecte la unidad al ordenador, abra su menú de arranque al encenderlo y elija la unidad.",
        ),
        figure(
          figureEn("android-result"),
          "El resultado en el teléfono: la escritura ha terminado, la unidad se ha releído y verificado.",
          "Ya se puede desconectar la unidad.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Qué puede fallar",
      blocks: [
        rows(
          [
            "Ninguna unidad en la lista",
            "El acceso se rechazó, el adaptador no transmite datos o el puerto no acepta accesorios. Desconecte la unidad, vuelva a conectarla y autorice el acceso.",
          ],
          [
            "`E1003`",
            "La unidad ya no está en esa ruta: se ha desconectado. En Termux, `termux-usb -l` da la nueva, y el identificador cambia con ella.",
          ],
          ["`E3003`", "La imagen, una vez descomprimida, es más grande que la unidad."],
          ["`E3005`", "El hash difiere: no se ha escrito nada. Descargue de nuevo la imagen."],
          [
            "`E4001`",
            "La escritura se interrumpió, por ejemplo porque se desconectó el adaptador. Escriba de nuevo la unidad completa.",
          ],
          [
            "`E4002`",
            "La unidad releída difiere de la imagen. Vuelva a intentarlo sin concentrador o con otro adaptador, y después con otra unidad.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "En un script",
      blocks: [
        text(
          "`write.sh` escribe en la unidad que le entrega `termux-usb`, y no escribe nada si la lista no contiene exactamente una unidad. Guarda el resultado en `result.json` y lee la lista con `jq`:",
        ),
        ANDROID.jq,
        ANDROID.script,
        text(
          "`phone.sh`, en la misma carpeta, recibe la ruta de la unidad y el identificador de una imagen. Mantiene despierto el teléfono y termina con el código de Bonk: 0 cuando la unidad se ha escrito y releído; si no, la clase que indica `bonk explain`. Si Android deniega el acceso, el código es 1.",
        ),
        ANDROID.launcher,
        ANDROID.run,
      ],
    },
  ],
};
