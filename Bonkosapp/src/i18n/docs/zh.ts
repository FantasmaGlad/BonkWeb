import type { Guide } from "../../types/guide";
import { burnZh } from "./burn/zh";
import { releaseZh } from "./release/zh";

export const guidesZh: readonly Guide[] = [
  {
    id: "start",
    title: "开始之前",
    summary: "Bonk 的功能和运行要求。",
    blocks: [
      {
        kind: "text",
        text: "Bonk 将可启动的镜像写入 U 盘或 SD 卡：Linux、BSD 或 Windows 安装程序、live 系统、救援工具。在 Linux 和 Android 上，它还能[刻录光盘](/docs/#burn)。写入会清空整个 U 盘：请先备份需要保留的内容。",
      },
      {
        kind: "text",
        text: "请从[下载页面](/install/)获取 Bonk。一个程序同时提供窗口和 Linux、FreeBSD、Windows、macOS 上的 `bonk` 命令；在 Android 上，由 Bonk 应用写入 U 盘。镜像来自[目录](/images/)：官方链接和 SHA-256 哈希值，每天从各发布方核对。",
      },
      {
        kind: "text",
        text: "您需要一个不小于镜像的 U 盘，并且需要网络连接，除非镜像已经在本计算机上。Bonk 需要写入磁盘时，会向系统申请相应权限。",
      },
    ],
  },
  {
    id: "window",
    title: "使用窗口写入 U 盘",
    summary: "先选择 U 盘，再选择镜像，最后确认。",
    blocks: [
      {
        kind: "text",
        text: "制作第一个 U 盘的每一步在[图文页面](/docs/write-usb/)上都有图片：U 盘、系统、摘要、写入和校验。",
      },
      {
        kind: "text",
        text: '若要使用本计算机上的文件或 https:// 地址，请打开 "Other image or options..."，而不是目录菜单。请提供发布方的 SHA-256 哈希值，或其 SHA256SUMS 文件的路径或地址：Bonk 会在触碰 U 盘之前进行校验。使用地址时必须提供。',
      },
      {
        kind: "text",
        text: '选定 U 盘后，目录只保留可以从该 U 盘启动的镜像。筛选器 "Whole list" 同时显示其他镜像，每个都附有原因，以及 "Write anyway" 按钮；该按钮按原样写入字节，U 盘可能无法启动。Android 应用也有相同的筛选器。',
      },
      {
        kind: "text",
        text: '"Catalog" 按钮列出所有系统。"Incognito" 会在 Tor Browser、Orbot 或 tor 服务运行时，让 Bonk 的网络流量经过 Tor。',
      },
    ],
  },
  {
    id: "command-line",
    title: "通过命令行写入",
    summary: "用三条命令从空白 U 盘完成写入。",
    blocks: [
      {
        kind: "text",
        text: "列出 U 盘，并记下您的 U 盘的稳定标识符，下文写作 `<DISK>`。",
      },
      { kind: "command", value: "bonk disk list" },
      {
        kind: "text",
        text: "在目录中查找镜像，并记下其标识符，下文写作 `<ID>`。",
      },
      { kind: "command", value: "bonk catalog list --search ubuntu" },
      {
        kind: "text",
        text: "`bonk catalog list --for <DISK>` 只保留可以从该 U 盘启动的镜像；若使用光驱的标识符，则保留可刻录到其光盘且能容纳的镜像。`--anyway` 会写入目录中不能从 U 盘启动的镜像，并按原样写入其字节。",
      },
      { kind: "text", text: "写入镜像。链接和哈希值来自已签名的目录。" },
      { kind: "command", value: "bonk disk write <DISK> --image <ID> --yes" },
      {
        kind: "text",
        text: "不加 `--yes` 时，Bonk 不会写入任何内容：它从不提问，因此脚本不会卡在提问上。`--dry-run` 只描述将要执行的操作，不做写入。",
      },
      {
        kind: "text",
        text: "文件或 https:// 地址同样可用；格式根据内容自动识别：.img、.iso、.gz、.xz、.zst、.bz2、.zip、.7z、.vhd、.vhdx、.qcow2、.vmdk。`--entry` 用于指定包含多个镜像的 .zip 或 .7z 归档中的镜像。使用 `--sha256` 指定已发布的哈希值，或使用 `--sha256-file` 指定发布方的校验和文件。",
      },
      { kind: "command", value: "bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes" },
      {
        kind: "text",
        text: "所有命令和选项见[命令参考](/commands/)。",
      },
      {
        kind: "text",
        text: "JSON 结果、退出代码以及同时写入多个 U 盘，见[关于脚本的页面](/docs/automate/)。",
      },
    ],
  },
  {
    id: "verify",
    title: "校验 U 盘或光盘",
    summary: "写入后回读，或稍后进行比对。",
    blocks: [
      {
        kind: "text",
        text: "写入完成后，Bonk 会回读 U 盘并与镜像比对。Windows 镜像始终逐个文件回读；对于其他镜像，`--no-verify` 可跳过回读。",
      },
      {
        kind: "text",
        text: "若要稍后将 U 盘与镜像进行比对，且不写入任何内容：",
      },
      { kind: "command", value: "bonk disk verify <DISK> ubuntu.iso" },
      {
        kind: "text",
        text: "使用光驱的标识符时，在 Linux 和 Termux 上，同一命令会比对光盘：可与文件比对，也可与已签名目录为某个镜像给出的大小和 SHA-256 比对，无需下载。镜像必须以 ISO 文件形式发布。",
      },
      { kind: "command", value: "bonk disk verify <DRIVE> --image <ID>" },
      {
        kind: "text",
        text: "光盘或 U 盘内容不一致时，报告错误代码 E4002。",
      },
      {
        kind: "text",
        text: "镜像的备份分区表位于其自身末尾，而不是更大的 U 盘末尾。Bonk 会在写入后修复它；`bonk disk repair-gpt <DISK> --dry-run` 可判断 U 盘是否需要修复。",
      },
    ],
  },
  {
    id: "windows",
    title: "Windows 安装镜像",
    summary: "解压到可启动的 U 盘，或被拒绝。",
    blocks: [
      {
        kind: "text",
        text: "Bonk 在写入前会分析每个镜像。Windows ISO 会被解压到计算机可以启动的 U 盘上；无法从 U 盘启动的镜像会被拒绝。",
      },
      {
        kind: "text",
        text: '在窗口中，"Windows drive: MBR table" 复选框可生成同时支持 BIOS 和 UEFI 启动、容量最高 2 TiB 的 U 盘；未勾选时，分区表为 GPT，U 盘仅在 UEFI 下启动。在命令行中，`--table` 做出相同的选择。',
      },
      {
        kind: "text",
        text: '若要不经过此检查、按原样写入镜像的字节，请在窗口中勾选 "Write the bytes as they are"，或指定 `--mode raw`。',
      },
    ],
  },
  {
    id: "hybrid",
    title: "仅为 DVD 制作的镜像",
    summary: "混合模式使其能在 UEFI 下从 U 盘启动。",
    blocks: [
      {
        kind: "text",
        text: "部分 ISO 镜像只能从 DVD 启动，无法从 U 盘启动。Bonk 以混合模式写入它们：镜像保持发布时的原样，其后附加一个指向 EFI 启动镜像的 MBR。U 盘仅在 UEFI 下启动。目录中需要此模式的镜像无需任何选项即可获得该模式；对于文件，请显式指定：",
      },
      { kind: "command", value: "bonk disk write <DISK> image.iso --mode hybrid --yes" },
      {
        kind: "text",
        text: "没有 EFI 启动镜像的 ISO 无法转换为混合模式，会被拒绝，错误代码 E3006。",
      },
    ],
  },
  {
    id: "vault",
    title: "一个 U 盘放置多个系统",
    summary: "保险库并排保存 ISO 镜像，并通过菜单启动它们。",
    blocks: [
      {
        kind: "text",
        text: "保险库在关闭 Secure Boot 的情况下支持 BIOS 和 UEFI 启动。在启用了 BitLocker 加密的 Windows PC 上，更改 Secure Boot 之前请先暂停 BitLocker。",
      },
      {
        kind: "text",
        text: "准备 U 盘。此操作会清空 U 盘，并创建一个 exFAT 数据分区和一个 EFI 启动分区；默认的 MBR 分区表可启动容量最高 2 TiB 的 U 盘，超过此容量需要 `--table gpt`。",
      },
      { kind: "command", value: "bonk vault init <DISK> --yes" },
      {
        kind: "text",
        text: "添加 ISO。Bonk 会检查菜单能否启动它，将其完整复制进去，然后回读。`bonk disk info debian.iso` 可说明镜像所属的系列；`--image <ID>` 则改从目录中获取。",
      },
      { kind: "command", value: "bonk vault add <DISK> debian.iso --yes" },
      { kind: "text", text: "`bonk vault list <DISK>` 列出保险库中的 ISO 镜像。" },
      { kind: "text", text: "`bonk vault remove <DISK> <NAME> --yes` 删除其中一个。" },
      {
        kind: "text",
        text: "`bonk vault update <DISK> --yes` 在 GRUB 和菜单与目录不一致时，将其替换为目录中的版本；ISO 镜像保持不变。",
      },
    ],
  },
  {
    id: "format",
    title: "将 U 盘重新用于存放文件",
    summary: "让 U 盘恢复完整容量。",
    blocks: [
      {
        kind: "text",
        text: "写入系统镜像后，U 盘不再显示完整容量。`bonk format` 为其创建分区表、一个分区和一个文件系统：32 GiB 及以下使用 FAT32，超过 32 GiB 使用 exFAT。",
      },
      { kind: "command", value: "bonk format <DISK> --label DATA --yes" },
      {
        kind: "text",
        text: "[关于存放文件的页面](/docs/reuse-usb/)说明为什么写入后 U 盘看起来是空的，并给出先显示计划的命令。",
      },
    ],
  },
  burnZh,
  {
    id: "backup",
    title: "将 U 盘或光盘复制为文件",
    summary: "生成原始镜像，复制后回读。",
    blocks: [
      {
        kind: "text",
        text: "`bonk backup` 将整个 U 盘复制为一个与 U 盘等大的原始镜像文件，然后回读该文件。它不会向 U 盘写入任何内容，也从不替换已有文件。请先卸载 U 盘：复制期间如果文件被改动，镜像会不一致。",
      },
      { kind: "command", value: "bonk backup <DISK> drive.img" },
      {
        kind: "text",
        text: "使用光驱的标识符时，在 Linux 和 Termux 上可复制光盘：",
      },
      { kind: "command", value: "bonk backup <DRIVE> disc.iso" },
      {
        kind: "text",
        text: "`bonk hash disc.iso` 给出文件的 SHA-256、SHA-512、SHA-1 和 MD5，可与发布方列出的哈希值比对。压缩镜像按其存储的形式计算哈希值。",
      },
    ],
  },
  {
    id: "safety",
    title: "Bonk 拒绝的操作",
    summary: "任何选项都无法绕过的规则，以及需要选项才能通过的规则。",
    blocks: [
      {
        kind: "text",
        text: "Bonk 从不写入系统所在的磁盘：安全过滤器始终优先，即使使用 `--force` 也是如此。其他内部磁盘需要 `--show-internal`，此时警告会更加严格。",
      },
      {
        kind: "text",
        text: "未经确认不会写入任何内容：窗口会等待三秒，命令行需要 `--yes`。",
      },
      {
        kind: "text",
        text: "哈希值与已发布的不一致的镜像，在触碰 U 盘之前即被拒绝；没有有效签名的目录，无论来自何处，也同样被拒绝。",
      },
      {
        kind: "text",
        text: "代理或 Tor 无响应时，连接即被终止：Bonk 从不绕过它们。",
      },
    ],
  },
  {
    id: "network",
    title: "代理与 Tor",
    summary: "通过代理或 Tor 发送全部流量。",
    blocks: [
      {
        kind: "text",
        text: "Bonk 可通过代理发送全部流量：`socks5h://`、`http://` 或 `https://`，必要时附带用户名和密码。域名解析由代理完成，因此仅能访问 IPv6 的代理也可用。若代理无响应，Bonk 会报错并停止，不会有任何流量直接发出。",
      },
      {
        kind: "text",
        text: '在窗口或 Android 应用中，打开 "Settings"，然后打开 "Proxy relay"：输入地址、用户名和密码，点击 "Test"，再点击 "Save"。"Pause" 会直接连接并保留地址，直到 "Resume"；"Remove" 则会删除地址。"Incognito" 使用 Tor 期间，代理处于等待状态。',
      },
      {
        kind: "text",
        text: "在命令行中，只需保存一次。Bonk 从标准输入读取地址，从不从终端读取，因此密码不会留在 shell 历史中：请将其写入只有您自己能读取的文件。",
      },
      { kind: "command", value: "bonk config set proxy < proxy.txt" },
      {
        kind: "text",
        text: "`--proxy` 仅作用于一条命令，`BONK_PROXY` 变量作用于一个会话；两者都优先于已保存的设置，包括暂停状态。若要直接连接且保留代理设置：",
      },
      { kind: "command", value: "bonk config set network.proxy_paused true" },
      {
        kind: "text",
        text: "`bonk network check` 显示所用路由，并通过该路由访问目录；`bonk config reset proxy` 删除代理设置。",
      },
      {
        kind: "text",
        text: 'Tor："Incognito" 在 Tor 运行后使用 Tor：窗口中需要 Tor Browser 或 tor 服务，Android 应用中需要 Orbot。在命令行中，请将 Tor 指定为代理，例如 `socks5h://127.0.0.1:9050`。',
      },
    ],
  },
  {
    id: "systems",
    title: "各系统的说明",
    summary: "取决于计算机的权限和设置。",
    blocks: [
      {
        kind: "text",
        text: "Linux 和 Windows：写入 U 盘时，系统会要求授权；仅安装命令行版本不需要管理员权限。在 Linux 上，写入、刻录或添加到保险库期间，计算机不会进入睡眠。",
      },
      {
        kind: "text",
        text: "macOS：系统提示时，请允许 Bonk 访问可移动卷。.dmg 包含窗口应用；命令行来自 Homebrew 或安装脚本。",
      },
      {
        kind: "text",
        text: "FreeBSD：Bonk 以 root 身份通过 pkg 从 Bonk 的已签名仓库安装。写入 U 盘在命令行中以 root 身份完成：通过 doas 或 sudo 运行 `bonk disk write`。",
      },
      {
        kind: "text",
        text: "Android：由 Bonk 应用写入 U 盘或刻录光盘。在 Termux 中，命令行无需 root 即可运行，配合与 Termux 同一来源的 Termux:API 应用。",
      },
      {
        kind: "text",
        text: "Chromebook：在 Linux 开发环境中，请先为 Linux 启用该 U 盘（ChromeOS 设置，Linux 开发环境，管理 USB 设备）。一个 U 盘一次只能属于一个环境：若要用于 Android 应用，请改为与 Google Play Store 共享。",
      },
    ],
  },
  releaseZh,
  {
    id: "problems",
    title: "出现问题时",
    summary: "错误代码、缺失的 U 盘和问题报告。",
    blocks: [
      {
        kind: "text",
        text: "每个错误都有代码：`bonk explain E1003` 解释其中一个，`bonk explain` 列出全部。",
      },
      {
        kind: "text",
        text: "列表中缺少某个 U 盘：`bonk disk list --all` 还会显示被排除的磁盘及其原因。",
      },
      {
        kind: "text",
        text: "`bonk capabilities` 说明本计算机允许做什么，以及为何不允许其余操作。",
      },
      {
        kind: "text",
        text: "`bonk diagnose --output report.json` 生成支持报告；默认会隐藏序列号和用户名。请将其附在 [GitHub](https://github.com/FantasmaGlad/Bonk/issues) 的问题中。",
      },
      {
        kind: "text",
        text: "安全漏洞应私下报告，绝不在公开的问题中报告：请参见 [security.bonk-os.app](https://security.bonk-os.app)。",
      },
    ],
  },
];
