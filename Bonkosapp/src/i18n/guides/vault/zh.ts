import { figureEn } from "../../../data/figures/en";
import { VAULT } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, text } from "../blocks";

export const vaultZh: GuidePageText = {
  title: "在一个 U 盘上放置多个 Linux ISO | Bonk",
  description:
    "在一个 U 盘上保存多个 ISO 镜像，并在启动时从菜单中选择：支持的系统、Secure Boot、BitLocker、窗口、命令行和脚本。",
  intro:
    "Bonk 保险库是一个 U 盘，它并排保存 ISO 镜像，并启动在菜单中选定的镜像，支持 BIOS 和 UEFI，需关闭 Secure Boot。添加一个系统只需复制一个文件，其他系统保持不变。",
  parts: [
    {
      id: "need",
      title: "准备工作",
      blocks: [
        text("大于所有镜像总和的 U 盘。准备过程会清空整个 U 盘；之后的添加不会清除任何内容。"),
        text("准备时需要网络连接：GRUB 引导加载程序来自已签名的目录，Bonk 会检查其哈希值。"),
        text("受支持系统的 ISO 镜像，从目录中获取或已经下载。"),
      ],
    },
    {
      id: "systems",
      title: "支持的系统",
      blocks: [
        text(
          "菜单可以启动 Debian、Ubuntu 和 Fedora 以及基于它们的系统的 live 镜像，还有 Linux Mint、Arch Linux、Manjaro、Garuda Linux、OpenMandriva、Mageia、antiX 和 MX Linux。它也能启动 Anaconda 安装程序（Fedora、Rocky Linux、AlmaLinux、CentOS Stream）和 openSUSE 的 Agama 安装程序。",
        ),
        text(
          "GParted 和 Clonezilla 也可从该菜单启动。Debian 的 netinst 安装程序则不能：Bonk 会以 E7004 拒绝它。",
        ),
        text("Bonk 根据内容而不是名称来识别镜像，并在复制之前说明菜单能否启动它："),
        VAULT.family,
        text(
          "Windows 和 NixOS 不能从保险库启动，各自需要单独的 U 盘：参见 [Windows U 盘](/docs/windows-usb-linux-mac/)和[混合模式](/docs/#hybrid)。",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot 与 BitLocker",
      blocks: [
        text("请在计算机的固件设置中关闭 Secure Boot：保险库的 GRUB 没有 Microsoft 的签名。"),
        text(
          "在使用 BitLocker 加密 Windows 的 PC 上，请先暂停 BitLocker，并备好恢复密钥：更改 Secure Boot 之后，Windows 可能会要求输入该密钥。",
        ),
      ],
    },
    {
      id: "window",
      title: "使用窗口",
      blocks: [
        steps(
          '选择 U 盘，然后选择 "Use as a vault (several ISO images)..."。',
          '选择 "Prepare as a vault..."，阅读警告，然后选择 "Erase and prepare"。',
          '为每个镜像选择 "Add an ISO..."。Bonk 检查其系列，复制镜像，然后回读。',
        ),
        figure(
          figureEn("vault-images"),
          "保险库面板：两个镜像 Clonezilla 和 GParted 及其大小，以及用于添加 ISO、更新 GRUB 和关闭的按钮。",
          "列表显示每个已复制并回读的镜像：只要 U 盘容量足够，可继续添加。",
        ),
        text(
          "Android 应用也有相同的面板。请使用 Bonk 而不是文件管理器添加镜像：它将每个镜像连续地复制为一整块，并记录某些系统启动时所需的位置。",
        ),
      ],
    },
    {
      id: "command-line",
      title: "在命令行中",
      blocks: [
        text("准备 U 盘，这会清空它："),
        VAULT.init,
        text("添加目录中的镜像。Bonk 下载镜像，检查其哈希值，然后复制："),
        VAULT.image,
        text(
          "或添加已下载的文件。`bonk vault add` 不接受哈希值：请先将文件的哈希值与发布方的比对。",
        ),
        VAULT.file,
        text("查看保险库中的内容："),
        VAULT.list,
        text("删除镜像、更新 GRUB 以及使用超过 2 TiB 的 U 盘，参见[保险库参考](/docs/#vault)。"),
      ],
    },
    {
      id: "result",
      title: "预期结果",
      blocks: [
        text(
          "`bonk vault list` 给出每个镜像的名称和大小。从该 U 盘启动后，计算机会显示保险库的菜单：选择一个镜像，随后进入该镜像自身的启动过程。",
        ),
      ],
    },
    {
      id: "errors",
      title: "可能出现的问题",
      blocks: [
        rows(
          ["`E7004`", "菜单无法启动此 ISO。请使用 `bonk disk write` 将其写入单独的 U 盘。"],
          ["`E7005`", "没有足以容纳该 ISO 的连续可用空间。请删除一个镜像，或准备更大的 U 盘。"],
          ["`E7006`", "保险库中已有同名的 ISO。"],
          ["`E7003`", "该 U 盘不是保险库，或其卷已损坏。`bonk vault init` 会准备并清空该 U 盘。"],
          [
            "`E3009`",
            "无法读取镜像目录，因此无法获取 GRUB。`bonk network check` 显示当前使用的线路。",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "在脚本中",
      blocks: [
        text(
          "`vault.sh` 接受 U 盘，然后是目录镜像的标识符。它先下载每个镜像并检查其哈希值，然后清空 U 盘并添加这些镜像。遇到第一个错误时，它以 Bonk 的代码停止；JSON 结果保留在文件夹中。代码 0 表示每个镜像都已复制并回读。",
        ),
        VAULT.script,
        VAULT.run,
      ],
    },
  ],
};
