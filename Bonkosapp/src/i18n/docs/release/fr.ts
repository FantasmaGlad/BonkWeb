import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseFr: Guide = {
  id: "release",
  title: "Vérifier un téléchargement de Bonk",
  summary: "Les empreintes signées et la provenance de chaque version.",
  blocks: [
    {
      kind: "text",
      text: `Les gestionnaires de paquets et les scripts d'installation contrôlent ce qu'ils téléchargent. Pour un fichier téléchargé à la main, prenez \`SHA256SUMS\`, \`SHA256SUMS.asc\` et \`bonk-release-key.asc\` dans la même [version publiée](${RELEASES}). Sous Linux, dans le dossier des fichiers :`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `La signature est bonne quand \`gpg\` affiche l'empreinte \`${RELEASE_CHECK.fingerprint}\`. La dernière commande répond ensuite OK pour chaque fichier téléchargé. Sous Windows, \`Get-FileHash\`, et sous macOS, \`shasum -a 256\` donnent l'empreinte à comparer à sa ligne de \`SHA256SUMS\`.`,
    },
    {
      kind: "text",
      text: "La provenance nomme le commit source et le workflow qui a construit le fichier. La ligne de commande de GitHub la contrôle, une fois connectée :",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
