import { UBUNTU_CHECK, UBUNTU_FINGERPRINT, VERIFY } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, steps, text } from "../blocks";

export const verifyEs: GuidePageText = {
  title: "Verificar una ISO: SHA-256 en Windows, macOS y Linux | Bonk",
  description:
    "Calcular el SHA-256 de una ISO en Windows, macOS o Linux, compararlo con el del editor, comprobar la firma y dejar que Bonk rechace un archivo distinto.",
  intro:
    "Calcule el SHA-256 del archivo y compárelo con el que da su editor. Si los 64 caracteres son los mismos, el archivo es aquel cuyo hash calculó el editor. Si difieren, descárguelo de nuevo y no escriba nada.",
  parts: [
    {
      id: "need",
      title: "Qué hace falta",
      blocks: [
        text(
          "La imagen tal como se descargó. El hash de una imagen comprimida se calcula antes de descomprimirla, salvo que su editor indique lo contrario.",
        ),
        text(
          "El SHA-256 que da su editor, en la página de descarga o en un archivo como `SHA256SUMS` o `CHECKSUM`. La página de un [sistema](/images/) nombra ese archivo y da el hash de sus imágenes del catálogo.",
        ),
      ],
    },
    {
      id: "proof",
      title: "Qué demuestra un hash y qué demuestra una firma",
      blocks: [
        text(
          "Un hash igual demuestra que el archivo no ha cambiado, por accidente o a propósito, desde que se calculó el hash. No dice quién lo calculó: quien puede sustituir la imagen en un servidor también puede sustituir el hash que está a su lado.",
        ),
        text(
          "Una firma válida demuestra que el titular de una clave firmó el archivo de hashes. Tiene valor cuando la huella de esa clave es la que da el editor, leída en un sitio distinto de aquel donde está la imagen.",
        ),
      ],
    },
    {
      id: "compute",
      title: "Calcular el hash",
      blocks: [
        text("Windows, en PowerShell. SHA-256 es su algoritmo por defecto:"),
        VERIFY.powershell,
        text("Windows, en el símbolo del sistema. Hay que nombrar el algoritmo:"),
        VERIFY.prompt,
        text("macOS:"),
        VERIFY.macos,
        text("Linux:"),
        VERIFY.linux,
        text("Cualquier sistema con Bonk, que da también SHA-512, SHA-1 y MD5:"),
        VERIFY.bonk,
      ],
    },
    {
      id: "compare",
      title: "Compararlo",
      blocks: [
        text(
          "Con el `SHA256SUMS` del editor en la carpeta de la imagen, un solo comando calcula y compara. En Linux:",
        ),
        VERIFY.compareLinux,
        text("En macOS:"),
        VERIFY.compareMacos,
        text(
          "La búsqueda por SHA-256 de la [página de sistemas](/images/) hace lo contrario: pegue un hash y nombra la imagen del catálogo que lo tiene. Un hash que no conoce no demuestra nada contra el archivo, que puede ser otra versión.",
        ),
      ],
    },
    {
      id: "write",
      title: "Dejar que Bonk lo compruebe antes de escribir",
      blocks: [
        text(
          "Bonk calcula el hash del archivo antes de tocar la unidad, y se niega a escribir si difiere. En la ventana:",
        ),
        steps(
          'Seleccione la unidad y abra "Other image or options...".',
          "Elija el archivo e indique su SHA-256, o la ruta o la dirección de `SHA256SUMS`.",
          'Elija "Write and erase this disk". La escritura solo empieza si el hash es el correcto.',
        ),
        text("En la línea de comandos:"),
        VERIFY.write,
        text(
          "`--sha256 <HEX>` recibe el hash mismo. `--dry-run` en lugar de `--yes` comprueba el archivo sin escribir nada. Una imagen del catálogo no necesita ninguna de las dos opciones: su hash viene con ella.",
        ),
      ],
    },
    {
      id: "signature",
      title: "Comprobar la firma del archivo de hashes",
      blocks: [
        text(
          `Ejemplo con Ubuntu, que firma \`SHA256SUMS\` en \`SHA256SUMS.gpg\`. Los pasos proceden de la página de Canonical [Verify an Ubuntu image](${UBUNTU_CHECK}). En Linux, descargue las claves y muestre sus huellas:`,
        ),
        VERIFY.keys,
        text(
          `Las imágenes están firmadas con la clave Ubuntu CD Image Automatic Signing Key. Su huella en la página de Canonical es \`${UBUNTU_FINGERPRINT}\`; la que se muestra debe ser la misma. Después, con la imagen y los dos archivos en la carpeta:`,
        ),
        VERIFY.signature,
        text(
          "Cada editor tiene sus propios archivos y sus propias claves: la página de su [sistema](/images/) enlaza las explicaciones.",
        ),
      ],
    },
    {
      id: "result",
      title: "Resultado esperado",
      blocks: [
        text(
          "Los 64 caracteres son los mismos. PowerShell los escribe en mayúsculas y las demás herramientas en minúsculas: el hash es el mismo.",
        ),
        text(
          "Con `SHA256SUMS`, la respuesta es `ubuntu.iso: OK`. Para la firma, `gpgv` responde `Good signature` y nombra la clave.",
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
            "El hash difiere y no se ha escrito nada. La descarga está incompleta o alterada, o el hash es el de otra versión: vuelva a obtener ambos del editor.",
          ],
          [
            "`E3007`",
            "La imagen es más corta de lo que declara, como tras una descarga interrumpida. Bonk lo indica incluso sin hash.",
          ],
          ["`E3001`", "El archivo no se puede leer: ruta incorrecta o permisos insuficientes."],
          [
            "`E0001`",
            "`SHA256SUMS` no tiene ninguna línea para este archivo. El hash se busca por el nombre de la imagen: devuelva al archivo su nombre publicado.",
          ],
        ),
        text("`bonk explain E3005` da las causas y el remedio de un código."),
      ],
    },
    {
      id: "script",
      title: "En un script",
      blocks: [
        text(
          "`verify.sh` recibe el archivo y el SHA-256 esperado. Termina con el código 0 si coinciden, 6 si el hash difiere o si el archivo no se puede leer, y 2 si el segundo argumento no tiene 64 caracteres.",
        ),
        VERIFY.script,
        text("Lo mismo para Windows, `verify.ps1`:"),
        VERIFY.scriptWindows,
        text(
          "Un script que después escribe no necesita ninguno de los dos: `bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes --json` hace la misma comprobación y termina con el código 6 antes de tocar la unidad. `bonk explain` lista cada error con su código de salida.",
        ),
      ],
    },
  ],
};
