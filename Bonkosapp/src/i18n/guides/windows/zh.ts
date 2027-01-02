import { figureEn } from "../../../data/figures/en";
import { RETAIL_PAGE, REVOCATION_PAGE, WINDOWS } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const windowsZh: GuidePageText = {
  title: "在 Linux 或 Mac 上制作 Windows 11 安装 U 盘 | Bonk",
  description:
    "在 Linux 或 macOS 上用 Windows 11、LTSC 或 Server 的 ISO 制作安装 U 盘：MBR 或 GPT、Secure Boot、超过 4 GiB 的 install.wim，以及脚本。",
  intro:
    "Bonk 将 Windows ISO 解压到 U 盘，使其能够启动安装程序，在 Linux 或 macOS 上与在 Windows 上相同。仅复制此 ISO 的字节是不够的：Microsoft 为 DVD 制作它，这样得到的 U 盘无法启动。",
  parts: [
    {
      id: "need",
      title: "准备工作",
      blocks: [
        text(
          "从[下载页面](/install/)获取的 Bonk。在 macOS 上，窗口应用位于 .dmg 中，命令行则来自 Homebrew 或安装脚本。",
        ),
        text(
          "大于 ISO 的 U 盘：当 ISO 超过 8 GB 时需要 16 GB，近期的一些 ISO 即是如此。写入会清空整个 U 盘。",
        ),
        text("Windows ISO，零售版或评估版。"),
      ],
    },
    {
      id: "iso",
      title: "选择哪个 ISO",
      blocks: [
        rows(
          [
            "零售版",
            `[Microsoft 页面](${RETAIL_PAGE})上的 Windows 11 ISO，适用于 x64 处理器。它包含多个版本，由产品密钥决定安装哪一个。该页面还按语言列出其 SHA-256。`,
          ],
          [
            "评估版",
            "Windows 11 企业版和 LTSC 为 90 天，Windows Server 为 180 天。目录中有它们的链接，因此 Bonk 可以自行下载。",
          ],
        ),
        text("[Windows 页面](/images/windows/)列出目录中的镜像及其 SHA-256。"),
      ],
    },
    {
      id: "window",
      title: "使用窗口写入 U 盘",
      blocks: [
        steps(
          "插入 U 盘并打开 Bonk。在 macOS 上，系统询问时请允许访问可移动宗卷。",
          '选择 U 盘。对于评估版，在目录菜单中选择 Windows。对于零售版 ISO，打开 "Other image or options..."，选择文件并粘贴其 SHA-256。',
        ),
        figure(
          figureEn("windows-system"),
          "以 windows 为搜索内容展开的系统列表：Windows Server 和 Windows 11 LTSC 的评估版，每个都注明期限。",
          "对于评估版：输入 `windows`，然后选择所需版本的那一行。",
        ),
        figure(
          figureEn("windows-file"),
          "已展开的选项：ISO 路径的输入框、其 SHA-256 的输入框，以及已勾选的 Windows U 盘复选框，对应 MBR 分区表。",
          '对于零售版 ISO："Choose the image..." 用于打开文件，其 SHA-256 填入第二个输入框。',
        ),
        stepsFrom(
          3,
          '保持 "Windows drive: MBR table" 复选框处于勾选状态，除非计算机需要 GPT。',
          '选择 "Write and erase this disk"，然后同意系统请求的授权。',
        ),
      ],
    },
    {
      id: "command-line",
      title: "通过命令行写入",
      blocks: [
        text("记下 U 盘的标识符，然后写入 ISO，并提供其已发布的哈希值："),
        WINDOWS.disks,
        WINDOWS.write,
        text("对于评估版，从目录中获取其标识符："),
        WINDOWS.evaluations,
        WINDOWS.image,
        text(
          "Bonk 根据内容识别 Windows ISO，无需任何选项即可解压。`--mode extract` 则强制要求解压：此时其他任何镜像都会被拒绝。",
        ),
      ],
    },
    {
      id: "table",
      title: "MBR 或 GPT",
      blocks: [
        rows(
          [
            "MBR",
            "默认选项。U 盘可在 UEFI 和 BIOS 下启动，最大 2 TiB。ARM64 镜像仅在 UEFI 下启动。",
          ],
          ["GPT", "U 盘仅在 UEFI 下启动。在窗口中取消勾选该复选框，或指定 `--table gpt`。"],
        ),
        text("此选择只针对安装 U 盘。内部磁盘的分区表由 Windows 安装程序决定。"),
      ],
    },
    {
      id: "large-file",
      title: "超过 4 GiB 的 install.wim",
      blocks: [
        text(
          "Bonk 将 U 盘格式化为 FAT32，它不能存放 4 GiB 或更大的文件。更大的 `install.wim` 会被拆分为 `install.swm`、`install2.swm` 等，这是 Windows 安装程序能够读取的格式。数据在复制时不会重新压缩，每个文件都会回读。",
        ),
        text(
          "4 GiB 或更大的固实 `install.esd` 无法这样拆分：该 ISO 会被拒绝，错误代码 E3002。使用 Microsoft 提供的同一 Windows 的 ISO 可避免此问题。",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot",
      blocks: [
        text(
          "Secure Boot 可以保持开启：ISO 的引导加载程序原样复制，并保留 Microsoft 的签名。Bonk 在写入结束时，以及在 JSON 结果的 `secure_boot` 字段中，给出其证书的名称。",
        ),
        text(
          `在三种情况下，计算机会拒绝从该 U 盘启动。由 Microsoft Windows Production PCA 2011 签名的加载程序，无法在已吊销该证书的 PC 上启动。由 Windows UEFI CA 2023 签名的加载程序，无法在固件不认识该证书的 PC 上启动。低于固件中所记录最低版本（SVN）的加载程序同样无法启动，即使由 Windows UEFI CA 2023 签名：请参阅 [Microsoft 的页面](${REVOCATION_PAGE})。前两种情况下，请选用加载程序带有这两个证书中另一个的 ISO，或在安装期间关闭 Secure Boot；第三种情况下，请选用更新的 ISO。`,
        ),
        text(
          "在使用 BitLocker 加密 Windows 的 PC 上，关闭 Secure Boot 之前请先暂停 BitLocker，并备好恢复密钥：更改 Secure Boot 之后，Windows 可能会要求输入该密钥。",
        ),
      ],
    },
    {
      id: "result",
      title: "预期结果",
      blocks: [
        text(
          "Bonk 给出写入的大小，说明每个文件都已回读并校验，并指出 U 盘可在哪些固件下启动。从该 U 盘启动后，计算机会显示 Windows 安装程序。",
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
            "哈希值与所提供的不一致：未写入任何内容。Microsoft 为每种语言分别给出哈希值。",
          ],
          ["`E3006`", "使用 `--mode extract` 时，该文件不是 Windows 安装 ISO。"],
          ["`E3003`", "U 盘太小，容纳不下 ISO 中的文件。"],
          ["`E2004`", "缺少 `--yes`：Bonk 不写入任何内容，也从不提问。"],
          ["`E4004`", "系统未授权访问该 U 盘。请重新运行命令并接受请求。"],
          ["`E4002`", "回读的某个文件与 ISO 不一致。请更换接口或读卡器，然后更换 U 盘。"],
        ),
      ],
    },
    {
      id: "script",
      title: "在脚本中",
      blocks: [
        text(
          "`windows-usb.sh` 接受 U 盘、ISO 及其 SHA-256。它以 Bonk 的代码结束：U 盘已写入并回读时为 0，否则为 `bonk explain` 所给出的类别。JSON 结果包含分区表、固件、证书，以及 `wim_parts` 中 `install.wim` 的分卷数量。",
        ),
        WINDOWS.script,
        WINDOWS.run,
      ],
    },
  ],
};
