import type { PrivacyText } from "../../types/privacy";
import { rows, text } from "../guides/blocks";

export const privacyFr: PrivacyText = {
  intro:
    "Bonk n'a ni compte, ni télémétrie, ni publicité. Un serveur ne voit une adresse IP que si Bonk ou un navigateur s'y connecte, comme décrit plus bas. Cette politique couvre l'application, la fenêtre, la ligne de commande et les sites de bonk-os.app.",
  version: (date) => `Version du ${date}`,
  parts: [
    {
      id: "device",
      title: "Données sur l'appareil",
      blocks: [
        text(
          "Bonk garde sur l'appareil ses réglages, le catalogue et les images téléchargées. L'adresse et le mot de passe d'un proxy, s'il est réglé, font partie des réglages ; la sauvegarde d'Android les exclut tous.",
        ),
        text(
          "Bonk lit le modèle, le numéro de série et les partitions des disques pour les afficher et protéger le disque système. Ces informations, les journaux et les rapports de `bonk diagnose` restent sur l'appareil.",
        ),
        text(
          "Désinstaller l'application Android supprime ses réglages et son catalogue. Une image enregistrée dans le dossier Téléchargements y reste jusqu'à sa suppression. Sur un ordinateur, les réglages, le catalogue et les images restent dans les dossiers de l'utilisateur une fois Bonk retiré.",
        ),
      ],
    },
    {
      id: "permissions",
      title: "Autorisations Android",
      blocks: [
        rows(
          ["`INTERNET`", "Lit le catalogue et télécharge l'image choisie."],
          [
            "`FOREGROUND_SERVICE`",
            "Poursuit un téléchargement (`FOREGROUND_SERVICE_DATA_SYNC`) ou une écriture (`FOREGROUND_SERVICE_CONNECTED_DEVICE`) quand l'application est en arrière-plan.",
          ],
          ["`POST_NOTIFICATIONS`", "Affiche l'avancement de cette opération."],
          ["`WAKE_LOCK`", "Garde l'appareil éveillé jusqu'à la fin de l'opération."],
          ["USB", "Accordé par l'utilisateur dans la fenêtre d'Android, pour chaque clé."],
        ),
      ],
    },
    {
      id: "connections",
      title: "Connexions du logiciel",
      blocks: [
        text(
          "Bonk se connecte pour le catalogue et pour les téléchargements demandés par l'utilisateur, en HTTPS. Chaque serveur reçoit l'adresse IP, le chemin demandé et la version de Bonk.",
        ),
        rows(
          ["`catalog.bonk-os.app`", "Catalogue signé, logos et fichiers d'amorçage d'un coffre."],
          [
            "Éditeur de l'image",
            "Image choisie dans le catalogue, ou adresse donnée par l'utilisateur. La politique de cet éditeur s'applique.",
          ],
          [
            "Proxy ou Tor",
            "Porte toutes les connexions une fois réglé. S'il ne répond pas, Bonk ne se connecte à rien.",
          ],
        ),
      ],
    },
    {
      id: "sites",
      title: "Sites et téléchargements",
      blocks: [
        text(
          "Les sites ne posent aucun cookie et ne chargent aucun script d'un tiers. Le navigateur garde `bonk-download`, le dernier téléchargement choisi sur l'accueil, et l'état d'affichage de docs.bonk-os.app.",
        ),
        text(
          "GitHub héberge les sites, le catalogue et les fichiers des versions ; Cloudflare sert les sites, le catalogue et les dépôts de paquets. Tous deux traitent l'adresse IP, le navigateur et le chemin de chaque requête, pour livrer les fichiers et protéger le service. L'éditeur de Bonk n'en garde que des nombres de téléchargements par jour, sans aucune adresse IP.",
        ),
        text(
          "Leurs journaux suivent leurs propres politiques : [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Cloudflare](https://www.cloudflare.com/privacypolicy/).",
        ),
      ],
    },
    {
      id: "stores",
      title: "Magasins d'applications",
      blocks: [
        text(
          "Un magasin qui distribue Bonk traite les données de ses utilisateurs selon sa propre politique. Il peut fournir à l'éditeur de Bonk des statistiques, des rapports de plantage et des avis publics ; Bonk n'y ajoute aucune donnée.",
        ),
      ],
    },
    {
      id: "messages",
      title: "Messages",
      blocks: [
        text(
          "Un message envoyé à une adresse de bonk-os.app sert à y répondre et, s'il signale une vulnérabilité, à la corriger et à la publier. Cloudflare le transmet au fournisseur de messagerie de l'éditeur. Il est supprimé une fois la demande close, ou plus tôt sur demande.",
        ),
      ],
    },
    {
      id: "rights",
      title: "Base légale et droits",
      blocks: [
        text(
          "Les requêtes aux sites et les messages sont traités pour un intérêt légitime, article 6(1)(f) du RGPD : livrer les fichiers, protéger le service, traiter les messages. Rien n'est vendu, et aucune décision n'est automatisée.",
        ),
        text(
          "GitHub et Cloudflare sont établis aux États-Unis et certifiés au titre du cadre de protection des données UE-États-Unis (Data Privacy Framework).",
        ),
        text(
          "L'accès, la rectification, l'effacement, la limitation et l'opposition se demandent à [support@bonk-os.app](mailto:support@bonk-os.app). Une réclamation peut être déposée auprès de l'autorité de protection des données du pays de résidence ; en France, la [CNIL](https://www.cnil.fr/).",
        ),
      ],
    },
    {
      id: "legal",
      title: "Mentions légales",
      blocks: [
        rows(
          [
            "Éditeur et responsable du traitement",
            "FantasmaGlad, particulier agissant à titre non professionnel (article 1-1, II de la loi n° 2004-575).",
          ],
          ["Contact", "[support@bonk-os.app](mailto:support@bonk-os.app)"],
          [
            "Hébergeur",
            "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
          ],
          ["Réseau", "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis"],
          [
            "Licence de Bonk",
            "[MIT](https://github.com/FantasmaGlad/Bonk/blob/main/LICENSE), sans garantie",
          ],
          [
            "Modifications",
            "Publiées sur cette page avec leur date ; [versions antérieures](https://github.com/FantasmaGlad/BonkWeb/commits/main/Bonkosapp/src/i18n/privacy).",
          ],
        ),
      ],
    },
  ],
};
