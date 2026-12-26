import { UBUNTU_CHECK, UBUNTU_FINGERPRINT, VERIFY } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, steps, text } from "../blocks";

export const verifyZh: GuidePageText = {
  title: "在 Windows、macOS 和 Linux 上用 SHA-256 校验 ISO | Bonk",
  description:
    "在 Windows、macOS 或 Linux 上计算 ISO 的 SHA-256，与发布方给出的值比对，检查签名，并让 Bonk 拒绝不一致的文件。",
  intro:
    "计算文件的 SHA-256，并与发布方给出的值比对。如果 64 个字符完全相同，该文件就是发布方计算哈希值时所用的文件。如果不同，请重新下载，不要写入。",
  parts: [
    {
      id: "need",
      title: "准备工作",
      blocks: [
        text("下载后未经改动的镜像。压缩镜像应在解压之前计算哈希值，除非发布方另有说明。"),
        text(
          "发布方给出的 SHA-256，位于下载页面，或位于 `SHA256SUMS`、`CHECKSUM` 之类的文件中。各[系统](/images/)的页面会指出该文件的名称，并给出目录中该系统镜像的哈希值。",
        ),
      ],
    },
    {
      id: "proof",
      title: "哈希值能证明什么，签名能证明什么",
      blocks: [
        text(
          "哈希值相同，证明自计算该哈希值以来，文件没有被意外或蓄意改动。它不能说明是谁计算的：能在服务器上替换镜像的人，也能替换旁边的哈希值。",
        ),
        text(
          "签名有效，证明哈希值文件由某个密钥的持有者签署。只有当该密钥的指纹与发布方给出的指纹一致，并且该指纹不是从存放镜像的地方读到的，这个签名才有意义。",
        ),
      ],
    },
    {
      id: "compute",
      title: "计算哈希值",
      blocks: [
        text("Windows，在 PowerShell 中。SHA-256 是其默认算法："),
        VERIFY.powershell,
        text("Windows，在命令提示符中。必须写明算法："),
        VERIFY.prompt,
        text("macOS："),
        VERIFY.macos,
        text("Linux："),
        VERIFY.linux,
        text("任何装有 Bonk 的系统，同时给出 SHA-512、SHA-1 和 MD5："),
        VERIFY.bonk,
      ],
    },
    {
      id: "compare",
      title: "比对哈希值",
      blocks: [
        text(
          "将发布方的 `SHA256SUMS` 放在镜像所在的文件夹中，一条命令即可完成计算和比对。在 Linux 上：",
        ),
        VERIFY.compareLinux,
        text("在 macOS 上："),
        VERIFY.compareMacos,
        text(
          "[系统页面](/images/)的 SHA-256 查找功能则相反：粘贴一个哈希值，它会指出目录中具有该哈希值的镜像。查不到某个哈希值，并不能说明文件有问题，它可能是另一个版本。",
        ),
      ],
    },
    {
      id: "write",
      title: "让 Bonk 在写入前检查",
      blocks: [
        text("Bonk 在触碰 U 盘之前计算文件的哈希值，如果不一致则拒绝写入。在窗口中："),
        steps(
          '选择 U 盘，然后打开 "Other image or options..."。',
          "选择文件，然后提供其 SHA-256，或 `SHA256SUMS` 的路径或地址。",
          '选择 "Write and erase this disk"。只有哈希值正确时才会开始写入。',
        ),
        text("在命令行中："),
        VERIFY.write,
        text(
          "`--sha256 <HEX>` 直接接受哈希值。用 `--dry-run` 代替 `--yes` 时，只检查文件，不写入任何内容。目录中的镜像不需要这两个选项：其哈希值随镜像一同提供。",
        ),
      ],
    },
    {
      id: "signature",
      title: "检查哈希值文件的签名",
      blocks: [
        text(
          `以 Ubuntu 为例，它在 \`SHA256SUMS.gpg\` 中为 \`SHA256SUMS\` 签名。以下步骤来自 Canonical 的页面 [Verify an Ubuntu image](${UBUNTU_CHECK})。在 Linux 上，下载密钥并显示其指纹：`,
        ),
        VERIFY.keys,
        text(
          `镜像由 Ubuntu CD Image Automatic Signing Key 签名。Canonical 页面上给出的该密钥指纹为 \`${UBUNTU_FINGERPRINT}\`；显示出的指纹必须与之相同。然后，将镜像和这两个文件放在同一文件夹中：`,
        ),
        VERIFY.signature,
        text("每个发布方都有各自的文件和密钥：其[系统](/images/)页面提供说明的链接。"),
      ],
    },
    {
      id: "result",
      title: "预期结果",
      blocks: [
        text(
          "64 个字符完全相同。PowerShell 以大写字母显示，其他工具以小写字母显示：哈希值是相同的。",
        ),
        text(
          "使用 `SHA256SUMS` 时，结果为 `ubuntu.iso: OK`。对于签名，`gpgv` 会回答 `Good signature` 并指出密钥名称。",
        ),
      ],
    },
    {
      id: "errors",
      title: "可能出现的问题",
      blocks: [
        rows(
          [
            "`E3005`",
            "哈希值不一致，未写入任何内容。下载不完整或被改动，或者该哈希值属于另一个版本：请从发布方重新获取文件和哈希值。",
          ],
          [
            "`E3007`",
            "镜像比其声明的长度短，例如下载中断之后。即使没有哈希值，Bonk 也会指出这一点。",
          ],
          ["`E3001`", "无法读取文件：路径错误，或权限不足。"],
          [
            "`E0001`",
            "`SHA256SUMS` 中没有该文件对应的行。哈希值是按镜像的名称查找的：请恢复文件发布时的名称。",
          ],
        ),
        text("`bonk explain E3005` 给出某个代码的原因和解决办法。"),
      ],
    },
    {
      id: "script",
      title: "在脚本中",
      blocks: [
        text(
          "`verify.sh` 接受文件和预期的 SHA-256。两者一致时以代码 0 结束；哈希值不一致或文件无法读取时为 6；第二个参数不是 64 个字符时为 2。",
        ),
        VERIFY.script,
        text("用于 Windows 的同一脚本，`verify.ps1`："),
        VERIFY.scriptWindows,
        text(
          "接下来还要写入的脚本不需要这两个脚本：`bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes --json` 会做同样的检查，并在触碰 U 盘之前以代码 6 结束。`bonk explain` 列出每个错误及其退出代码。",
        ),
      ],
    },
  ],
};
