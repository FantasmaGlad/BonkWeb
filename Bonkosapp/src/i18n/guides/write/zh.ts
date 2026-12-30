import { figureEn } from "../../../data/figures/en";
import {
  ADVANCED_STARTUP_PAGE,
  NOVO_PAGE,
  OPEN_APP_PAGE,
  SECURE_BOOT_PAGE,
  THIRD_PARTY_CA_PAGE,
} from "../../../data/makerPages";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { bootKeys, figure, rows, steps, text } from "../blocks";

const PREPARE: readonly GuidePart[] = [
  {
    id: "need",
    title: "开始之前",
    blocks: [
      text(
        "一个容量不小于系统镜像的 U 盘：8 GB 可容纳大多数系统，16 GB 可容纳几乎所有系统，包括近期的 Windows。写入会清空整个 U 盘：请先将其中的文件复制到别处。",
      ),
      text("一台已连接网络的计算机。Bonk 从发布方下载系统并进行校验。"),
    ],
  },
  {
    id: "install",
    title: "1. 安装 Bonk",
    blocks: [
      text("在这台计算机上打开[下载页面](/install/)，下载适用于其系统的文件，然后打开该文件。"),
      rows(
        [
          "Windows",
          "打开 .exe 文件，然后在“开始”菜单中找到 Bonk。SmartScreen 可能会拦截它很少见到的文件：其详细信息中会显示仍要运行的按钮。",
        ],
        [
          "macOS",
          `打开 .dmg 文件，然后将 Bonk 拖到“应用程序”文件夹。如果 macOS 首次打开时将其拦截，请在系统设置的“隐私与安全性”中允许它（[Apple 的页面](${OPEN_APP_PAGE})）。`,
        ],
        ["Linux", "打开 .deb 或 .rpm 文件，或输入该页面为您的软件包管理器给出的命令。"],
        [
          "Android",
          "手机也可以写入 U 盘：请参阅[关于 Android 的页面](/docs/bootable-usb-android/)。",
        ],
      ),
      text("只允许运行来自本网站的文件。指南说明了如何[检查其签名](/docs/#release)。"),
    ],
  },
];

const CHOOSE: readonly GuidePart[] = [
  {
    id: "drive",
    title: "2. 选择 U 盘",
    blocks: [
      text("请先拔出其他 U 盘和外接磁盘。插入 U 盘，打开 Bonk，然后在列表中选择该 U 盘。"),
      figure(
        figureEn("write-drive"),
        "Bonk 的窗口：列表中有一个 15.7 GB 的 U 盘，已被选中，显示其名称和容量。",
        "选择名称和容量与您的 U 盘一致的那一行。",
      ),
      rows(
        [
          "应显示的内容",
          '列表旁会打开 "WRITE AN IMAGE TO THIS DISK" 面板。系统所在的磁盘永远不会被列为可选项。',
        ],
        [
          "列表中有多个 U 盘",
          "拔出要使用的那个：它所在的行会在几秒内消失。重新插入后，选择再次出现的那一行。",
        ],
        ["两个相同的 U 盘", "只插入要清空的那一个：列表中两者显示相同的名称和容量。"],
        [
          "列表中没有 U 盘",
          "换用计算机上的另一个接口，不要经过集线器。在 macOS 上，请允许访问可移动宗卷。",
        ],
      ),
    ],
  },
  {
    id: "system",
    title: "3. 选择系统",
    blocks: [
      text(
        '打开 "Choose a system..."，输入名称，然后选择一行。图中，`netinst` 会找到 Debian 的安装程序。窗口中的搜索不识别版本号：请输入 `debian`，而不是 `Debian 13`。',
      ),
      figure(
        figureEn("write-system"),
        '展开的系统列表：搜索框中是 "netinst"，下方是匹配的镜像，每个都显示名称和版本。',
        '对于使用 Intel 或 AMD 处理器的 PC，此处请选择 "Debian 13.8.0 netinst"，而不是第一行。',
      ),
      rows(
        [
          "应选择哪一行",
          "对于使用 Intel 或 AMD 处理器的 PC，选择不带处理器名称的行。请排除 `mac-netinst` 行：它们不带处理器名称，但并非在所有 PC 上都能启动。`aarch64` 用于 ARM64 计算机，`riscv64` 用于 RISC-V，`i686` 用于 32 位 PC。",
        ],
        ["`netinst` 的含义", "一种安装程序，在安装过程中从网络获取系统的其余部分。"],
        ["列表始终为空", "请缩短搜索内容。如果完全没有显示任何系统，说明计算机无法连接网络。"],
      ),
    ],
  },
  {
    id: "summary",
    title: "4. 阅读摘要",
    blocks: [
      text("先核对镜像，再核对将被清空的磁盘：其名称和容量必须与您的 U 盘一致。"),
      figure(
        figureEn("write-summary"),
        "摘要：将被清空的磁盘、所有数据都会丢失的警告，以及用于开始写入的可用按钮。",
        "最后一次核对：按下按钮后，此 U 盘中的文件将会丢失。",
      ),
      rows(
        ["应显示的内容", '"Write and erase this disk" 按钮倒计时三秒，然后变为可用。'],
        ["不是要使用的 U 盘", "请在列表中选择另一行。按下按钮之前不会写入任何内容。"],
        [
          "关于 Secure Boot 的一行",
          "它说明哪些 PC 接受此 U 盘。如果某台 PC 拒绝它，本页最后一部分说明了处理方法。",
        ],
      ),
    ],
  },
];

const WRITE: readonly GuidePart[] = [
  {
    id: "write",
    title: "5. 写入",
    blocks: [
      text(
        '选择 "Write and erase this disk"。系统可能会要求输入您的密码：它保护磁盘，而 Bonk 需要得到它的许可。',
      ),
      figure(
        figureEn("write-progress"),
        "正在写入：显示已写入的数据量、总量、速度，以及一个取消按钮。",
        "进度条推进期间，请保持 U 盘插入。",
      ),
      rows(
        [
          "应显示的内容",
          '先是 "Download"，然后是 "Checking the image"，再然后是 "Writing" 及已写入的数据量。',
        ],
        ["`E3008`", "下载已中断。请重新开始：下载会从中断处继续，U 盘未受影响。"],
        ["`E4004`", "许可被拒绝。请重新开始，并接受请求。"],
        ["`E4001`", "写入已中断，例如因为 U 盘被拔出。请重新完整写入 U 盘。"],
      ),
    ],
  },
  {
    id: "check",
    title: "6. 等待校验",
    blocks: [
      text("Bonk 回读它写入的全部内容，而不是整个 U 盘，并与镜像进行比对。您无需执行任何操作。"),
      figure(
        figureEn("write-verify"),
        "正在校验：显示已回读的数据量、总量、速度，以及一个取消按钮。",
        "写入已结束，但校验尚未结束：请勿拔出 U 盘。",
      ),
      rows([
        "`E4002`",
        "U 盘中的内容与写入的内容不一致。请换用另一个接口重新写入，不要经过集线器。如果错误再次出现，说明 U 盘已经损耗：请换用另一个。",
      ]),
    ],
  },
  {
    id: "done",
    title: "7. 取下 U 盘",
    blocks: [
      text('显示 "WRITE FINISHED" 后，关闭该消息并拔出 U 盘。'),
      figure(figureEn("write-done"), "结果：写入已完成，U 盘已回读并校验。", "U 盘已经可以使用。"),
      rows([
        "计算机提示 U 盘为空或无法读取",
        "这是正常现象，U 盘没有问题。如果 Windows 提示将其格式化，请拒绝：格式化会清除安装程序。请参阅[将 U 盘重新用于存放文件](/docs/reuse-usb/)的页面。",
      ]),
    ],
  },
];

const START: readonly GuidePart[] = [
  {
    id: "boot",
    title: "8. 从 U 盘启动 PC",
    blocks: [
      steps(
        "保存您的工作，然后关闭要安装系统的 PC。",
        "将 U 盘直接插入该 PC，不要经过集线器。",
        "打开电源，并立即连续多次按下其启动菜单键。",
        "在菜单中选择该 U 盘。如果有两行都是它，请选择以 UEFI 开头的那一行。",
      ),
      bootKeys(
        {
          acer: ["Acer", "`F12`，需先在按 `F2` 打开的设置中启用此菜单。"],
          apple: ["Apple，使用 Intel 处理器的 Mac", "按住 `Option`。"],
          asusLaptop: ["ASUS，笔记本电脑", "先按住 `Esc`，再按电源键。"],
          asusBoard: ["ASUS，主板", "`F8`。"],
          dell: ["Dell", "`F12`。"],
          gigabyte: ["Gigabyte，主板", "`F12`。"],
          hp: ["HP", "先按 `Esc`，再按 `F9`。"],
          lenovo: [
            "Lenovo",
            `\`F12\`，或同时按 \`Fn\` 和 \`F12\`。在已关机的 IdeaPad 上，小的 Novo 按钮会打开一个菜单，从中也可进入启动菜单（[关于此按钮的页面](${NOVO_PAGE})）。`,
          ],
          msiBoard: ["MSI，主板", "`F11`。"],
          surface: [
            "Microsoft Surface",
            "按住音量减小键，按一下电源键，当徽标下方出现转动的圆点时松开音量减小键。",
          ],
        },
        "{brand} 的页面",
      ),
      text("其他品牌请查看 PC 的说明书或开机时的第一个画面，其中会注明启动菜单的按键。"),
      text(
        `不使用按键时，Windows 也可以从 USB 设备重新启动：在其设置的“系统”下的“恢复”中可打开高级启动（[Microsoft 的页面](${ADVANCED_STARTUP_PAGE})）。`,
      ),
      text(
        "启动菜单只对本次启动有效：磁盘的常规启动顺序保持不变。如果您改为在固件设置中更改了该顺序，请在安装后将内置磁盘重新排在首位。否则，每次启动都会再次打开安装程序。",
      ),
    ],
  },
  {
    id: "refused",
    title: "如果 PC 没有从 U 盘启动",
    blocks: [
      rows(
        ["打开的是原来的系统", "按键太晚。请将 PC 完全关机，然后在通电后立即按下该键。"],
        [
          "菜单中没有该 U 盘",
          "换用 PC 上的另一个接口。为其他处理器写入的 U 盘也不会出现：请核对在第 3 点中选择的那一行。",
        ],
        [
          "出现关于 Secure Boot 或安全冲突的消息",
          `此 PC 不信任该系统的签名。有些 PC 提供一项设置，可接受 Microsoft 的第三方证书（[Lenovo 的示例](${THIRD_PARTY_CA_PAGE})）。否则，请在安装期间关闭 Secure Boot（[Microsoft 的页面](${SECURE_BOOT_PAGE})），如果已安装的系统能在其开启时启动，再将其重新开启。`,
        ],
      ),
      text(
        "在使用 BitLocker 加密 Windows 的 PC 上，更改 Secure Boot 之前请先暂停 BitLocker，并备好恢复密钥：之后 Windows 可能会要求输入该密钥。",
      ),
    ],
  },
];

export const writeZh: GuidePageText = {
  title: "制作可启动 U 盘，每一步都有图片 | Bonk",
  description:
    "第一次制作安装 U 盘，每一步都配有图片：选择 U 盘、选择系统、阅读摘要、写入，然后从 U 盘启动 PC。无需命令。",
  intro:
    "从一个空白 U 盘，到能从它启动的 PC。每一步给出一个操作、随后应显示的内容，以及显示其他内容时的处理方法。无需任何命令。",
  parts: [...PREPARE, ...CHOOSE, ...WRITE, ...START],
};
