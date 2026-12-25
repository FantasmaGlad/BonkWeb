import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseEs: Guide = {
  id: "release",
  title: "Verificar una descarga de Bonk",
  summary: "Los hashes firmados y la procedencia de cada versión.",
  blocks: [
    {
      kind: "text",
      text: `Los gestores de paquetes y los scripts de instalación comprueban lo que descargan. Para un archivo descargado a mano, tome \`SHA256SUMS\`, \`SHA256SUMS.asc\` y \`bonk-release-key.asc\` de la misma [versión](${RELEASES}). En Linux, en la carpeta de los archivos:`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `La firma es correcta cuando \`gpg\` muestra la huella \`${RELEASE_CHECK.fingerprint}\`. El último comando responde entonces OK para cada archivo descargado. En Windows, \`Get-FileHash\`, y en macOS, \`shasum -a 256\` dan el hash que hay que comparar con su línea de \`SHA256SUMS\`.`,
    },
    {
      kind: "text",
      text: "La procedencia indica el commit de origen y el flujo de trabajo que generó el archivo. La línea de comandos de GitHub la comprueba una vez que se ha iniciado sesión:",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
