import { REUSE } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, text } from "../blocks";

export const reuseZh: GuidePageText = {
  title: "将可启动 U 盘重新用于存放文件 | Bonk",
  description:
    "写入之后，U 盘看起来是空的、容量变小或无法读取：为什么它并没有损坏，以及让它恢复完整容量以存放文件的命令。",
  intro:
    "写入之后，计算机可能显示 U 盘为空、容量小于实际容量，或无法读取。它并没有损坏：其中是一个系统，计算机不会将其作为文件读取。三条命令即可让它重新用于存放文件。",
  parts: [
    {
      id: "why",
      title: "计算机显示的内容",
      blocks: [
        rows(
          ["为空或无法读取", "U 盘中是安装程序的分区，其格式无法由这台计算机打开。"],
          ["容量小于实际容量", "只显示安装程序的一个分区，而不显示 U 盘的其余部分。"],
          [
            "Windows 提示将其格式化",
            "只要还需要用该 U 盘启动 PC，就请拒绝：格式化会清除安装程序。",
          ],
        ),
      ],
    },
    {
      id: "before",
      title: "开始之前",
      blocks: [
        text("格式化会清空整个 U 盘，包括安装程序。请先完成安装，并将需要保留的文件复制到别处。"),
        text(
          "命令在终端中输入：Windows 上使用 PowerShell，macOS 和大多数 Linux 桌面上使用“终端”。在 Windows 和 macOS 上，安装窗口应用时不包含 `bonk` 命令：由[下载页面](/install/)上的安装脚本添加。",
        ),
      ],
    },
    {
      id: "format",
      title: "让 U 盘恢复完整容量",
      blocks: [
        text("请先拔出其他 U 盘和外接磁盘。插入 U 盘，并记下第一列中它的标识符："),
        REUSE.disks,
        text("用该标识符替换 `<DISK>`。此命令仅说明实际执行时会做什么，不会清除任何内容："),
        REUSE.plan,
        text(
          "其输出不显示型号：请在第一条命令的列表中确认，该标识符的型号和容量与该 U 盘一致。然后将其清空并格式化。`DATA` 是它将使用的名称：",
        ),
        REUSE.format,
      ],
    },
    {
      id: "result",
      title: "预期结果",
      blocks: [
        text(
          "U 盘以 DATA 为名称显示其完整容量，并可存放文件。Bonk 对 32 GiB 及以下的 U 盘选用 FAT32，对更大的选用 exFAT。",
        ),
        text(
          "FAT32 无法存放 4 GiB 或更大的文件。若要在小容量 U 盘上存放更大的文件，请在最后两条命令中加上 `--fs exfat`。",
        ),
      ],
    },
    {
      id: "errors",
      title: "可能出现的问题",
      blocks: [
        rows(
          ["`E1003`", "没有磁盘使用此标识符：U 盘已被拔出，或名称输入有误。"],
          ["`E2001`", "Bonk 拒绝此磁盘，例如因为系统正从它运行。请核对标识符。"],
          ["`E2003`", "仍有程序在使用该 U 盘。请关闭相关文件和窗口，然后重试。"],
          ["`E2004`", "缺少 `--yes`：Bonk 没有清除任何内容，也从不提问。"],
          ["`E4004`", "系统拒绝了访问。请重新运行命令并接受请求。"],
          ["`E7001`", "格式化失败。请换用另一个接口；如果错误再次出现，说明 U 盘已经损耗。"],
        ),
      ],
    },
  ],
};
