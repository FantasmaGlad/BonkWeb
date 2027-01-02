import { AUTOMATE } from "../../../data/guideCommands";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { rows, text } from "../blocks";

const RESULTS: readonly GuidePart[] = [
  {
    id: "json",
    title: "Des résultats en JSON",
    blocks: [
      text(
        "Sous Windows et macOS, la fenêtre s'installe sans la commande `bonk` : le script d'installation de la [page de téléchargement](/install/) l'ajoute.",
      ),
      text(
        "`--json` écrit le résultat d'une commande sur la sortie standard, en un objet qui porte un `schema_version`. Le journal et les erreurs vont sur la sortie d'erreur.",
      ),
      AUTOMATE.list,
      text(
        "`bonk schema` liste les sorties décrites par un JSON Schema, et donne celui qui est nommé. Voici celui du résultat d'une écriture :",
      ),
      AUTOMATE.schema,
    ],
  },
  {
    id: "codes",
    title: "Codes de sortie",
    blocks: [
      rows(
        ["0", "Le travail est fait. Pour une écriture, la clé a aussi été relue."],
        ["1", "L'opération a échoué : disque absent, accès refusé, erreur d'écriture."],
        ["2", "Argument ou réglage invalide, ou `--yes` absent."],
        ["3", "Le filtre de sécurité a refusé le disque."],
        ["4", "La clé relue diffère de l'image."],
        ["5", "L'opération a été annulée."],
        ["6", "L'image a été refusée ou non téléchargée : empreinte, format, taille, réseau."],
      ),
      text(
        "Chaque message d'erreur finit par un code stable. `bonk explain` en donne les causes, le remède et le code de sortie :",
      ),
      AUTOMATE.explain,
      text(
        "Bonk lui-même ne pose jamais de question : sans `--yes`, il n'écrit rien et finit avec le code 2. Le système peut demander son autorisation d'écrire, et le script attend alors la réponse : `--elevate never` l'évite.",
      ),
    ],
  },
];

const SAFETY: readonly GuidePart[] = [
  {
    id: "hash",
    title: "Imposer une empreinte",
    blocks: [
      text(
        "Avec une empreinte, Bonk contrôle le fichier avant de toucher à la clé, et le refuse par E3005 quand elle diffère. Le résultat dit alors `sha256_checked` : true.",
      ),
      AUTOMATE.hash,
      AUTOMATE.sums,
      text(
        "`--image <ID>` prend le lien et l'empreinte dans le catalogue signé. Une adresse https:// exige une empreinte ; un fichier local ne l'exige pas, et un script en donne une à chaque fois.",
      ),
    ],
  },
  {
    id: "rehearse",
    title: "Répéter sans clé",
    blocks: [
      text(
        "`--dry-run` trouve le disque, applique le filtre de sécurité, analyse l'image et donne le plan. Il n'écrit rien sur la clé, mais il télécharge l'image :",
      ),
      AUTOMATE.dryRun,
      text(
        "`--simulate` écrit dans un fichier au lieu d'un disque, avec les mêmes étapes, le même résultat et les mêmes codes de sortie :",
      ),
      AUTOMATE.simulate,
      text(
        "Un rapport fait sur un autre ordinateur rejoue sa liste de disques. `--fixture` accepte les lectures, `--dry-run` et `--simulate`, et refuse toute écriture sur un disque :",
      ),
      AUTOMATE.capture,
      AUTOMATE.replay,
    ],
  },
];

const FOLLOW: readonly GuidePart[] = [
  {
    id: "progress",
    title: "Suivre une écriture",
    blocks: [
      text("`--progress json` écrit un événement JSON par ligne sur la sortie standard :"),
      AUTOMATE.progress,
      rows(
        [
          "`progress`",
          "`phase` vaut `download`, `source`, `authorize`, `write`, `flush` ou `verify`. `bytes_done` monte jusqu'à `bytes_total`, qui vaut `null` quand la taille est inconnue.",
        ],
        ["`result`", "Dernière ligne d'une écriture réussie : le même objet que `--json`."],
        ["`error`", "Dernière ligne d'une écriture qui échoue : le code et le message."],
      ),
    ],
  },
  {
    id: "serve",
    title: "Piloter Bonk depuis un programme",
    blocks: [
      text(
        "`bonk serve` lit une demande JSON par ligne sur l'entrée standard, et répond sur la sortie standard avec le même `id`. Il envoie d'abord un événement `ready` qui porte sa version. Cette demande liste les méthodes :",
      ),
      AUTOMATE.serve,
      text(
        "`disk.write` prend les options de la commande dans `params`, et envoie les mêmes événements de progression, chacun avec son `request_id`. Une seule écriture tourne à la fois : une seconde demande est refusée par E6001, et `cancel` arrête la première. `watch.start` annonce les clés branchées ou retirées.",
      ),
      text(
        "Gardez l'entrée standard ouverte jusqu'à la réponse : la fermer annule l'écriture en cours et termine le service.",
      ),
    ],
  },
  {
    id: "rights",
    title: "L'autorisation d'écrire",
    blocks: [
      text(
        "Chaque écriture demande son autorisation au système, et une demande sans réponse laisse le script en attente. `--elevate never` échoue par E4004 au lieu de demander. Avec `write-many.sh`, plusieurs demandes peuvent s'afficher à la fois, une par clé. Sous Linux et FreeBSD, un script lancé en root par sudo ou doas ne reçoit pas de demande.",
      ),
    ],
  },
];

const SERIES: GuidePart = {
  id: "script",
  title: "Écrire plusieurs clés",
  blocks: [
    text(
      "Branchez les clés et lisez la liste. Recopiez dans `drives.txt` l'identifiant de chaque clé à effacer, un par ligne :",
    ),
    AUTOMATE.disks,
    text(
      "Ne remplissez jamais ce fichier avec toute la liste : une clé personnelle branchée ce jour-là serait effacée aussi. Le script n'a pas d'option pour toutes les clés.",
    ),
    text(
      "`write-many.sh` demande un shell POSIX, comme le `sh` de Linux. Il prend l'identifiant d'une image du catalogue, le fichier, et le nombre de clés à écrire à la fois, de 1 à 99. Il refuse un identifiant absent ou écrit deux fois, puis télécharge l'image et la contrôle, le tout avant la première écriture.",
    ),
    text(
      "Deux clés qui portent le même numéro de série peuvent avoir le même identifiant. Le script refuse un identifiant présent deux fois parmi les clés branchées, au départ puis avant chaque écriture : débranchez l'autre clé.",
    ),
    AUTOMATE.script,
    AUTOMATE.run,
    text(
      "Chaque clé a son propre `bonk` et son propre fichier dans le dossier `results-` du jour, dont la dernière ligne est le résultat ou l'erreur, sauf si l'écriture a été arrêtée. `written.txt`, dans le même dossier, liste les clés écrites et relues. Le script écrit toutes les clés de la liste, puis finit avec 0 quand chacune a été écrite et relue, ou avec 1 quand une au moins a échoué.",
    ),
    text(
      "Après Ctrl+C, le script arrête les écritures en cours, n'en commence aucune autre, attend leur fin, puis finit avec 130. Une clé dont l'écriture a été arrêtée n'est pas utilisable : écrivez-la de nouveau.",
    ),
    text(
      "Les clés d'un même hub se partagent sa vitesse : plus de clés à la fois ne finit pas toujours plus tôt. N'étiquetez une clé qu'une fois que sa ligne la dit écrite et relue.",
    ),
  ],
};

export const automateFr: GuidePageText = {
  title: "Écrire des clés USB par script, une ou plusieurs | Bonk",
  description:
    "Résultats JSON, codes de sortie, empreintes imposées, essais à blanc, disques simulés, progression, protocole de bonk serve, et un script pour plusieurs clés USB.",
  intro:
    "La commande `bonk` ne pose aucune question, donne ses résultats en JSON et finit par un code stable. Cette page porte ce sur quoi un script peut compter, puis un script qui écrit les clés d'une liste lue d'abord.",
  parts: [...RESULTS, ...SAFETY, ...FOLLOW, SERIES],
};
