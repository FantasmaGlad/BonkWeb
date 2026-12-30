import { AUTOMATE } from "../../../data/guideCommands";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { rows, text } from "../blocks";

const RESULTS: readonly GuidePart[] = [
  {
    id: "json",
    title: "JSON 格式的结果",
    blocks: [
      text(
        "在 Windows 和 macOS 上，安装窗口应用时不包含 `bonk` 命令：由[下载页面](/install/)上的安装脚本添加。",
      ),
      text(
        "`--json` 将命令的结果写到标准输出，形式为一个带有 `schema_version` 的对象。日志和错误写到标准错误输出。",
      ),
      AUTOMATE.list,
      text(
        "`bonk schema` 列出由 JSON Schema 描述的各种输出，并给出所指定的那一个。下面是写入结果的 Schema：",
      ),
      AUTOMATE.schema,
    ],
  },
  {
    id: "codes",
    title: "退出代码",
    blocks: [
      rows(
        ["0", "操作已完成。对于写入，U 盘也已回读。"],
        ["1", "操作失败：未找到磁盘、访问被拒绝、写入错误。"],
        ["2", "参数或设置无效，或缺少 `--yes`。"],
        ["3", "安全过滤器拒绝了该磁盘。"],
        ["4", "回读的 U 盘内容与镜像不一致。"],
        ["5", "操作已取消。"],
        ["6", "镜像被拒绝或未能下载：哈希值、格式、大小、网络。"],
      ),
      text("每条错误消息都以一个稳定的代码结尾。`bonk explain` 给出其原因、解决方法和退出代码："),
      AUTOMATE.explain,
      text(
        "Bonk 本身从不提问：不加 `--yes` 时，它不写入任何内容，并以代码 2 结束。系统可能会请求写入许可，此时脚本会等待答复：`--elevate never` 可避免这种情况。",
      ),
    ],
  },
];

const SAFETY: readonly GuidePart[] = [
  {
    id: "hash",
    title: "强制要求哈希值",
    blocks: [
      text(
        "提供哈希值后，Bonk 会在触碰 U 盘之前检查文件，若不一致则以 E3005 拒绝。此时结果中会有 `sha256_checked`：true。",
      ),
      AUTOMATE.hash,
      AUTOMATE.sums,
      text(
        "`--image <ID>` 从已签名的目录中获取链接和哈希值。https:// 地址必须提供哈希值；本地文件则不强制要求，而脚本应当每次都提供。",
      ),
    ],
  },
  {
    id: "rehearse",
    title: "不使用 U 盘进行试运行",
    blocks: [
      text(
        "`--dry-run` 查找磁盘，应用安全过滤器，分析镜像并给出计划。它不向 U 盘写入任何内容，但会下载镜像：",
      ),
      AUTOMATE.dryRun,
      text("`--simulate` 写入文件而不是磁盘，步骤、结果和退出代码均相同："),
      AUTOMATE.simulate,
      text(
        "在另一台计算机上生成的报告可以重现其磁盘列表。`--fixture` 接受读取、`--dry-run` 和 `--simulate`，并拒绝对磁盘的任何写入：",
      ),
      AUTOMATE.capture,
      AUTOMATE.replay,
    ],
  },
];

const FOLLOW: readonly GuidePart[] = [
  {
    id: "progress",
    title: "跟踪写入进度",
    blocks: [
      text("`--progress json` 在标准输出上每行写出一个 JSON 事件："),
      AUTOMATE.progress,
      rows(
        [
          "`progress`",
          "`phase` 为 `download`、`source`、`authorize`、`write`、`flush` 或 `verify`。`bytes_done` 逐渐增加到 `bytes_total`；大小未知时，后者为 `null`。",
        ],
        ["`result`", "写入成功时的最后一行：与 `--json` 相同的对象。"],
        ["`error`", "写入失败时的最后一行：代码和消息。"],
      ),
    ],
  },
  {
    id: "serve",
    title: "从程序中驱动 Bonk",
    blocks: [
      text(
        "`bonk serve` 从标准输入每行读取一个 JSON 请求，并在标准输出上以相同的 `id` 作答。它首先发送一个带有版本号的 `ready` 事件。以下请求列出所有方法：",
      ),
      AUTOMATE.serve,
      text(
        "`disk.write` 通过 `params` 接收命令的选项，并发送相同的进度事件，每个事件都带有 `request_id`。同一时间只运行一次写入：第二个请求会以 E6001 被拒绝，`cancel` 会停止第一个。`watch.start` 通知 U 盘的插入和拔出。",
      ),
      text("在收到回答之前，请保持标准输入打开：关闭它会取消正在进行的写入，并结束服务。"),
    ],
  },
  {
    id: "rights",
    title: "写入许可",
    blocks: [
      text(
        "每次写入都会向系统申请许可，请求无人答复时，脚本会一直等待。`--elevate never` 会以 E4004 失败，而不是提出请求。使用 `write-many.sh` 时，可能同时出现多个请求，每个 U 盘一个。在 Linux 和 FreeBSD 上，通过 sudo 或 doas 以 root 身份启动的脚本不会收到请求。",
      ),
    ],
  },
];

const SERIES: GuidePart = {
  id: "script",
  title: "写入多个 U 盘",
  blocks: [
    text("插入各个 U 盘并阅读列表。将每个要清空的 U 盘的标识符抄入 `drives.txt`，每行一个："),
    AUTOMATE.disks,
    text(
      "切勿将整个列表填入此文件：当天插入的个人 U 盘也会被清空。该脚本没有针对所有 U 盘的选项。",
    ),
    text(
      "`write-many.sh` 需要 POSIX shell，例如 Linux 的 `sh`。它接受目录镜像的标识符、该文件，以及同时写入的 U 盘数量，从 1 到 99。它拒绝不存在或重复列出的标识符，然后下载镜像并进行检查，这一切都在第一次写入之前完成。",
    ),
    text(
      "序列号相同的两个 U 盘可能具有相同的标识符。如果某个标识符在 U 盘列表中出现两次，脚本会拒绝它，开始时检查一次，每次写入之前再检查一次：请拔出另一个 U 盘。",
    ),
    AUTOMATE.script,
    AUTOMATE.run,
    text(
      "每个 U 盘都有自己的 `bonk` 进程，并在当天的 `results-` 文件夹中有自己的文件，其最后一行是结果或错误，写入被中止时除外。同一文件夹中的 `written.txt` 列出已写入并回读的 U 盘。脚本会写入列表中的所有 U 盘，当每个 U 盘都已写入并回读时以 0 结束，当至少有一个失败时以 1 结束。",
    ),
    text(
      "按下 Ctrl+C 后，脚本会停止正在进行的写入，不再开始其他写入，等待它们结束，然后以 130 退出。写入被中止的 U 盘无法使用：请重新写入。",
    ),
    text(
      "同一集线器上的 U 盘共享其速度：同时写入更多 U 盘并不总能更早完成。只有当某个 U 盘的那一行说明它已写入并回读时，才为它贴上标签。",
    ),
  ],
};

export const automateZh: GuidePageText = {
  title: "用脚本写入一个或多个 U 盘 | Bonk",
  description:
    "JSON 结果、退出代码、强制哈希值、试运行、模拟磁盘、进度事件、bonk serve 协议，以及一个写入多个 U 盘的脚本。",
  intro:
    "`bonk` 命令从不提问，以 JSON 给出结果，并以稳定的代码结束。本页先说明脚本可以依赖的内容，再给出一个脚本，用于写入一份事先核对过的列表中的各个 U 盘。",
  parts: [...RESULTS, ...SAFETY, ...FOLLOW, SERIES],
};
