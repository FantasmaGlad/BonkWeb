import type { PrivacyText } from "../../types/privacy";
import { rows, text } from "../guides/blocks";

export const privacyEn: PrivacyText = {
  intro:
    "Bonk has no account, no telemetry and no advertising. A server sees an IP address only when Bonk or a browser connects to it, as described below. This policy covers the application, the window, the command line and the sites of bonk-os.app.",
  version: (date) => `Version of ${date}`,
  parts: [
    {
      id: "device",
      title: "Data on the device",
      blocks: [
        text(
          "Bonk stores its settings, the catalog and the downloaded images on the device. The address and the password of a proxy, when one is set, are part of the settings; the Android backup excludes them all.",
        ),
        text(
          "Bonk reads the model, the serial number and the partitions of the drives to show them and to protect the system disk. This information, the logs and the reports of `bonk diagnose` stay on the device.",
        ),
        text(
          "Uninstalling the Android application deletes its settings and its catalog. An image saved in the Downloads folder stays there until it is deleted. On a computer, the settings, the catalog and the images stay in the folders of the user after Bonk is removed.",
        ),
      ],
    },
    {
      id: "permissions",
      title: "Android permissions",
      blocks: [
        rows(
          ["`INTERNET`", "Reads the catalog and downloads the chosen image."],
          [
            "`FOREGROUND_SERVICE`",
            "Continues a download (`FOREGROUND_SERVICE_DATA_SYNC`) or a write (`FOREGROUND_SERVICE_CONNECTED_DEVICE`) when the application is in the background.",
          ],
          ["`POST_NOTIFICATIONS`", "Shows the progress of that operation."],
          ["`WAKE_LOCK`", "Keeps the device awake until the operation ends."],
          ["USB", "Granted by the user in the dialog of Android, for each drive."],
        ),
      ],
    },
    {
      id: "connections",
      title: "Connections of the software",
      blocks: [
        text(
          "Bonk connects for the catalog and for the downloads that the user asks for, over HTTPS. Each server receives the IP address, the path requested and the version of Bonk.",
        ),
        rows(
          ["`catalog.bonk-os.app`", "Signed catalog, logos, and the boot files of a vault."],
          [
            "Publisher of the image",
            "Image chosen in the catalog, or address given by the user. The policy of that publisher applies.",
          ],
          [
            "Proxy or Tor",
            "Carries every connection once it is set. If it does not answer, Bonk connects to nothing.",
          ],
        ),
      ],
    },
    {
      id: "sites",
      title: "Sites and downloads",
      blocks: [
        text(
          "The sites set no cookie and load no script from a third party. The browser keeps `bonk-download`, the last download chosen on the home page, and the display state of docs.bonk-os.app.",
        ),
        text(
          "GitHub hosts the sites, the catalog and the release files; Cloudflare serves the sites, the catalog and the package repositories. Both process the IP address, the browser and the path of each request, to deliver the files and to protect the service. The publisher of Bonk keeps only daily numbers of downloads from them, without any IP address.",
        ),
        text(
          "Their logs follow their own policies: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Cloudflare](https://www.cloudflare.com/privacypolicy/).",
        ),
      ],
    },
    {
      id: "stores",
      title: "Application stores",
      blocks: [
        text(
          "A store that distributes Bonk processes the data of its users under its own policy. It may give the publisher of Bonk statistics, crash reports and public reviews; Bonk adds no data to them.",
        ),
      ],
    },
    {
      id: "messages",
      title: "Messages",
      blocks: [
        text(
          "A message sent to an address of bonk-os.app serves to answer it and, when it reports a vulnerability, to correct and publish it. Cloudflare relays it to the mail provider of the publisher. It is deleted once the matter is closed, or earlier on request.",
        ),
      ],
    },
    {
      id: "rights",
      title: "Legal basis and rights",
      blocks: [
        text(
          "Requests to the sites and messages are processed for a legitimate interest, Article 6(1)(f) of the GDPR: deliver the files, protect the service, handle the messages. Nothing is sold, and no decision is automated.",
        ),
        text(
          "GitHub and Cloudflare are established in the United States and certified under the EU-U.S. Data Privacy Framework.",
        ),
        text(
          "Access, rectification, erasure, restriction and objection are requested at [support@bonk-os.app](mailto:support@bonk-os.app). A complaint can be lodged with the data protection authority of the country of residence; in France, the [CNIL](https://www.cnil.fr/).",
        ),
      ],
    },
    {
      id: "legal",
      title: "Legal notice",
      blocks: [
        rows(
          [
            "Publisher and data controller",
            "FantasmaGlad, an individual acting without professional purpose (Article 1-1, II of French Act 2004-575).",
          ],
          ["Contact", "[support@bonk-os.app](mailto:support@bonk-os.app)"],
          [
            "Host",
            "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States",
          ],
          [
            "Network",
            "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, United States",
          ],
          [
            "License of Bonk",
            "[MIT](https://github.com/FantasmaGlad/Bonk/blob/main/LICENSE), provided without warranty",
          ],
          [
            "Changes",
            "Published on this page with their date; [earlier versions](https://github.com/FantasmaGlad/BonkWeb/commits/main/Bonkosapp/src/i18n/privacy).",
          ],
        ),
      ],
    },
  ],
};
