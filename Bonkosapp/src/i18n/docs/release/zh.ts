import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseZh: Guide = {
  id: "release",
  title: "校验 Bonk 下载文件",
  summary: "每个版本的已签名哈希值和构建来源。",
  blocks: [
    {
      kind: "text",
      text: `软件包管理器和安装脚本会校验其下载的内容。对于手动下载的文件，请从同一个[版本](${RELEASES})中获取 \`SHA256SUMS\`、\`SHA256SUMS.asc\` 和 \`bonk-release-key.asc\`。在 Linux 上，在文件所在的文件夹中执行：`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `当 \`gpg\` 显示指纹 \`${RELEASE_CHECK.fingerprint}\` 时，签名有效。最后一条命令会为每个下载的文件输出 OK。在 Windows 上，\`Get-FileHash\`，在 macOS 上，\`shasum -a 256\` 给出的哈希值需与 \`SHA256SUMS\` 中对应的行进行比对。`,
    },
    {
      kind: "text",
      text: "来源信息给出生成该文件的源提交和工作流。登录后，GitHub 命令行可对其进行校验：",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
