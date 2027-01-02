import { REUSE } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, text } from "../blocks";

export const reuseEs: GuidePageText = {
  title: "Volver a usar un USB de arranque para archivos | Bonk",
  description:
    "Tras una escritura, una unidad USB parece vacía, pequeña o ilegible: por qué no está averiada, y el comando que le devuelve todo su tamaño para archivos.",
  intro:
    "Tras una escritura, el equipo puede mostrar la unidad vacía, más pequeña de lo que es o ilegible. No está averiada: contiene un sistema, que el equipo no lee como archivos. Tres comandos la convierten de nuevo en una unidad para archivos.",
  parts: [
    {
      id: "why",
      title: "Qué muestra el equipo",
      blocks: [
        rows(
          [
            "Vacía o ilegible",
            "La unidad contiene las particiones de un instalador, en formatos que este equipo no abre.",
          ],
          [
            "Más pequeña de lo que es",
            "Solo se muestra una partición del instalador, no el resto de la unidad.",
          ],
          [
            "Windows propone formatearla",
            "Rechácelo mientras la unidad aún deba arrancar un PC: el formateo borraría el instalador.",
          ],
        ),
      ],
    },
    {
      id: "before",
      title: "Antes de empezar",
      blocks: [
        text(
          "El formateo borra toda la unidad, incluido el instalador. Termine primero la instalación y copie en otro lugar los archivos que quiera conservar.",
        ),
        text(
          "Los comandos se escriben en un terminal: PowerShell en Windows, Terminal en macOS y en la mayoría de los escritorios de Linux. En Windows y macOS, la ventana se instala sin el comando `bonk`: el script de instalación de la [página de descarga](/install/) lo añade.",
        ),
      ],
    },
    {
      id: "format",
      title: "Devolver a la unidad todo su tamaño",
      blocks: [
        text(
          "Desconecte antes las demás unidades USB y los discos externos. Conecte la unidad y anote su identificador, que aparece en la primera columna:",
        ),
        REUSE.disks,
        text(
          "Ponga este identificador en lugar de `<DISK>`. Este comando dice lo que se haría, y no borra nada:",
        ),
        REUSE.plan,
        text(
          "La respuesta no da el modelo: compruebe en la lista del primer comando que este identificador tiene el modelo y el tamaño de la unidad. Después bórrela y formatéela. `DATA` es el nombre que llevará:",
        ),
        REUSE.format,
      ],
    },
    {
      id: "result",
      title: "Resultado esperado",
      blocks: [
        text(
          "La unidad muestra todo su tamaño con el nombre DATA y admite archivos. Bonk ha elegido FAT32 hasta 32 GiB y exFAT por encima.",
        ),
        text(
          "FAT32 no admite ningún archivo de 4 GiB o más. Para archivos más grandes en una unidad pequeña, añada `--fs exfat` a los dos últimos comandos.",
        ),
      ],
    },
    {
      id: "errors",
      title: "Qué puede fallar",
      blocks: [
        rows(
          [
            "`E1003`",
            "Ningún disco tiene este identificador: se desconectó la unidad o el nombre está mal copiado.",
          ],
          [
            "`E2001`",
            "Bonk rechaza este disco, por ejemplo porque el sistema funciona desde él. Compruebe el identificador.",
          ],
          [
            "`E2003`",
            "Un programa todavía usa la unidad. Cierre sus archivos y ventanas y vuelva a intentarlo.",
          ],
          ["`E2004`", "Falta `--yes`: Bonk no ha borrado nada y nunca hace preguntas."],
          [
            "`E4004`",
            "El sistema denegó el acceso. Ejecute de nuevo el comando y acepte la petición.",
          ],
          [
            "`E7001`",
            "El formateo falló. Pruebe otro puerto; si el error vuelve, la unidad está gastada.",
          ],
        ),
      ],
    },
  ],
};
