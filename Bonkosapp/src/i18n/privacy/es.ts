import type { PrivacyText } from "../../types/privacy";
import { rows, text } from "../guides/blocks";

export const privacyEs: PrivacyText = {
  intro:
    "Bonk no tiene cuenta, ni telemetría, ni publicidad. Un servidor solo ve una dirección IP cuando Bonk o un navegador se conecta a él, como se describe más abajo. Esta política cubre la aplicación, la ventana, la línea de comandos y los sitios de bonk-os.app.",
  version: (date) => `Versión del ${date}`,
  parts: [
    {
      id: "device",
      title: "Datos en el dispositivo",
      blocks: [
        text(
          "Bonk guarda en el dispositivo sus ajustes, el catálogo y las imágenes descargadas. La dirección y la contraseña de un proxy, si se configura, forman parte de los ajustes; la copia de seguridad de Android los excluye todos.",
        ),
        text(
          "Bonk lee el modelo, el número de serie y las particiones de las unidades para mostrarlas y proteger el disco del sistema. Esta información, los registros y los informes de `bonk diagnose` permanecen en el dispositivo.",
        ),
        text(
          "Al desinstalar la aplicación de Android se eliminan sus ajustes y su catálogo. Una imagen guardada en la carpeta Descargas permanece allí hasta que se borra. En un ordenador, los ajustes, el catálogo y las imágenes permanecen en las carpetas del usuario después de quitar Bonk.",
        ),
      ],
    },
    {
      id: "permissions",
      title: "Permisos de Android",
      blocks: [
        rows(
          ["`INTERNET`", "Lee el catálogo y descarga la imagen elegida."],
          [
            "`FOREGROUND_SERVICE`",
            "Continúa una descarga (`FOREGROUND_SERVICE_DATA_SYNC`) o una escritura (`FOREGROUND_SERVICE_CONNECTED_DEVICE`) cuando la aplicación está en segundo plano.",
          ],
          ["`POST_NOTIFICATIONS`", "Muestra el progreso de esa operación."],
          ["`WAKE_LOCK`", "Mantiene el dispositivo activo hasta que termina la operación."],
          ["USB", "Lo concede el usuario en el cuadro de Android, para cada unidad."],
        ),
      ],
    },
    {
      id: "connections",
      title: "Conexiones del programa",
      blocks: [
        text(
          "Bonk se conecta para el catálogo y para las descargas que pide el usuario, por HTTPS. Cada servidor recibe la dirección IP, la ruta solicitada y la versión de Bonk.",
        ),
        rows(
          [
            "`catalog.bonk-os.app`",
            "Catálogo firmado, logotipos y archivos de arranque de una bóveda.",
          ],
          [
            "Editor de la imagen",
            "Imagen elegida en el catálogo, o dirección indicada por el usuario. Se aplica la política de ese editor.",
          ],
          [
            "Proxy o Tor",
            "Lleva todas las conexiones una vez configurado. Si no responde, Bonk no se conecta a nada.",
          ],
        ),
      ],
    },
    {
      id: "sites",
      title: "Sitios y descargas",
      blocks: [
        text(
          "Los sitios no instalan ninguna cookie ni cargan scripts de terceros. El navegador guarda `bonk-download`, la última descarga elegida en la página de inicio, y el estado de visualización de docs.bonk-os.app.",
        ),
        text(
          "GitHub aloja los sitios, el catálogo y los archivos de las versiones; Cloudflare sirve los sitios, el catálogo y los repositorios de paquetes. Ambos tratan la dirección IP, el navegador y la ruta de cada petición, para entregar los archivos y proteger el servicio. El editor de Bonk solo conserva de ellos cifras diarias de descargas, sin ninguna dirección IP.",
        ),
        text(
          "Sus registros siguen sus propias políticas: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Cloudflare](https://www.cloudflare.com/privacypolicy/).",
        ),
      ],
    },
    {
      id: "stores",
      title: "Tiendas de aplicaciones",
      blocks: [
        text(
          "Una tienda que distribuye Bonk trata los datos de sus usuarios según su propia política. Puede facilitar al editor de Bonk estadísticas, informes de fallos y reseñas públicas; Bonk no les añade ningún dato.",
        ),
      ],
    },
    {
      id: "messages",
      title: "Mensajes",
      blocks: [
        text(
          "Un mensaje enviado a una dirección de bonk-os.app sirve para responderlo y, si comunica una vulnerabilidad, para corregirla y publicarla. Cloudflare lo transmite al proveedor de correo del editor. Se elimina una vez cerrado el asunto, o antes si se solicita.",
        ),
      ],
    },
    {
      id: "rights",
      title: "Base jurídica y derechos",
      blocks: [
        text(
          "Las peticiones a los sitios y los mensajes se tratan por un interés legítimo, artículo 6(1)(f) del RGPD: entregar los archivos, proteger el servicio, tratar los mensajes. No se vende nada y ninguna decisión es automatizada.",
        ),
        text(
          "GitHub y Cloudflare están establecidos en Estados Unidos y certificados conforme al Marco de Privacidad de Datos UE-EE. UU. (Data Privacy Framework).",
        ),
        text(
          "El acceso, la rectificación, la supresión, la limitación y la oposición se solicitan en [support@bonk-os.app](mailto:support@bonk-os.app). Se puede presentar una reclamación ante la autoridad de protección de datos del país de residencia; en Francia, la [CNIL](https://www.cnil.fr/).",
        ),
      ],
    },
    {
      id: "legal",
      title: "Aviso legal",
      blocks: [
        rows(
          [
            "Editor y responsable del tratamiento",
            "FantasmaGlad, particular que actúa sin fines profesionales (artículo 1-1, II de la ley francesa 2004-575).",
          ],
          ["Contacto", "[support@bonk-os.app](mailto:support@bonk-os.app)"],
          [
            "Alojamiento",
            "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos",
          ],
          ["Red", "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, Estados Unidos"],
          [
            "Licencia de Bonk",
            "[MIT](https://github.com/FantasmaGlad/Bonk/blob/main/LICENSE), sin garantía",
          ],
          [
            "Cambios",
            "Publicados en esta página con su fecha; [versiones anteriores](https://github.com/FantasmaGlad/BonkWeb/commits/main/Bonkosapp/src/i18n/privacy).",
          ],
        ),
      ],
    },
  ],
};
