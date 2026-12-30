import { figureEn } from "../../../data/figures/en";
import { VAULT } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, text } from "../blocks";

export const vaultEs: GuidePageText = {
  title: "Poner varias ISO de Linux en una sola unidad USB | Bonk",
  description:
    "Guardar varias imágenes ISO en una unidad USB y elegir una al arrancar: sistemas aceptados, Secure Boot, BitLocker, ventana, línea de comandos, script.",
  intro:
    "Una bóveda de Bonk es una unidad USB que guarda imágenes ISO una junto a otra e inicia la que se elige en un menú, en BIOS y en UEFI, con Secure Boot desactivado. Añadir un sistema copia un archivo, y los demás se conservan.",
  parts: [
    {
      id: "need",
      title: "Qué hace falta",
      blocks: [
        text(
          "Una unidad más grande que todas las imágenes juntas. La preparación borra toda la unidad; las adiciones posteriores no borran nada.",
        ),
        text(
          "Una conexión de red para la preparación: el cargador de arranque GRUB procede del catálogo firmado, y Bonk comprueba su hash.",
        ),
        text("Imágenes ISO de los sistemas aceptados, tomadas del catálogo o ya descargadas."),
      ],
    },
    {
      id: "systems",
      title: "Sistemas aceptados",
      blocks: [
        text(
          "El menú arranca las imágenes live de Debian, Ubuntu y Fedora, y de sistemas basados en ellos, Linux Mint, Arch Linux, Manjaro, Garuda Linux, OpenMandriva, Mageia, antiX y MX Linux. También arranca el instalador Anaconda (Fedora, Rocky Linux, AlmaLinux, CentOS Stream) y el instalador Agama de openSUSE.",
        ),
        text(
          "GParted y Clonezilla también arrancan desde el menú. El instalador netinst de Debian no: Bonk lo rechaza con E7004.",
        ),
        text(
          "Bonk reconoce una imagen por su contenido, no por su nombre, y dice antes de la copia si el menú puede arrancarla:",
        ),
        VAULT.family,
        text(
          "Windows y NixOS no arrancan desde una bóveda y cada uno necesita una unidad propia: véanse la [unidad de Windows](/docs/windows-usb-linux-mac/) y el [modo híbrido](/docs/#hybrid).",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot y BitLocker",
      blocks: [
        text(
          "Desactive Secure Boot en los ajustes del firmware del equipo: Microsoft no firma el GRUB de la bóveda.",
        ),
        text(
          "En un PC donde BitLocker cifra Windows, suspenda primero BitLocker y tenga a mano la clave de recuperación: Windows puede pedirla tras un cambio de Secure Boot.",
        ),
      ],
    },
    {
      id: "window",
      title: "Con la ventana",
      blocks: [
        steps(
          'Seleccione la unidad y después "Use as a vault (several ISO images)...".',
          'Elija "Prepare as a vault...", lea la advertencia y después elija "Erase and prepare".',
          'Elija "Add an ISO..." para cada imagen. Bonk comprueba su familia, la copia y después la relee.',
        ),
        figure(
          figureEn("vault-images"),
          "El panel de la bóveda: dos imágenes con su tamaño, Clonezilla y GParted, y los botones para añadir una ISO, actualizar GRUB y cerrar.",
          "La lista muestra cada imagen ya copiada y releída: añada tantas como quepan en la unidad.",
        ),
        text(
          "La aplicación de Android tiene el mismo panel. Añada las imágenes con Bonk y no con un gestor de archivos: Bonk copia cada una de una sola pieza y anota la posición que algunos sistemas necesitan para arrancar.",
        ),
      ],
    },
    {
      id: "command-line",
      title: "En la línea de comandos",
      blocks: [
        text("Prepare la unidad, lo que la borra:"),
        VAULT.init,
        text(
          "Añada una imagen del catálogo. Bonk la descarga, comprueba su hash y después la copia:",
        ),
        VAULT.image,
        text(
          "O un archivo ya descargado. `bonk vault add` no recibe ningún hash: compare antes el del archivo con el del editor.",
        ),
        VAULT.file,
        text("Vea lo que contiene la bóveda:"),
        VAULT.list,
        text(
          "Quitar una imagen, actualizar GRUB y las unidades de más de 2 TiB están en la [referencia de la bóveda](/docs/#vault).",
        ),
      ],
    },
    {
      id: "result",
      title: "Resultado esperado",
      blocks: [
        text(
          "`bonk vault list` da el nombre y el tamaño de cada imagen. Iniciado desde la unidad, el equipo muestra el menú de la bóveda: elija una imagen y seguirá su propio arranque.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Qué puede fallar",
      blocks: [
        rows(
          [
            "`E7004`",
            "El menú no puede arrancar esta ISO. Escríbala en una unidad aparte con `bonk disk write`.",
          ],
          [
            "`E7005`",
            "Ningún espacio libre de una sola pieza es tan grande como la ISO. Quite una imagen o prepare una unidad más grande.",
          ],
          ["`E7006`", "Ya hay una ISO con este nombre en la bóveda."],
          [
            "`E7003`",
            "La unidad no es una bóveda, o su volumen está dañado. `bonk vault init` la prepara y la borra.",
          ],
          [
            "`E3009`",
            "El catálogo no se puede leer, así que no se puede descargar GRUB. `bonk network check` muestra la ruta en uso.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "En un script",
      blocks: [
        text(
          "`vault.sh` recibe la unidad y después los identificadores de las imágenes del catálogo. Primero descarga cada imagen y comprueba su hash; después borra la unidad y añade las imágenes. Se detiene en el primer error con el código de Bonk; los resultados JSON quedan en la carpeta. El código 0 significa que cada imagen se ha copiado y releído.",
        ),
        VAULT.script,
        VAULT.run,
      ],
    },
  ],
};
