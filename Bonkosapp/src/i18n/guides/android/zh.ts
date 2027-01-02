import { figureEn } from "../../../data/figures/en";
import { ANDROID } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const androidZh: GuidePageText = {
  title: "用 Android 手机制作可启动 U 盘 | Bonk",
  description:
    "在 Android 手机或平板电脑上写入 Linux 或 Windows 安装 U 盘，使用 USB 转接头，无需 root：Bonk 应用，或用于脚本的 Termux。",
  intro:
    "Bonk 应用将可启动镜像写入连接在 Android 手机或平板电脑上的 U 盘，无需 root，也无需计算机。它从发布方下载镜像，检查其 SHA-256，写入镜像，然后回读 U 盘。",
  parts: [
    {
      id: "need",
      title: "准备工作",
      blocks: [
        text(
          "Android 8.0 或更高版本，ARM64 或 x86_64 设备，且其 USB 接口支持外接设备（USB 主机模式，也称为 OTG）。",
        ),
        text(
          "从[下载页面](/install/)获取的 Bonk 应用；如果 U 盘无法直接插入接口，还需要转接头。SD 卡通过 USB 读卡器连接。",
        ),
        text("不小于镜像的 U 盘。写入会清空整个 U 盘：请先备份其中的内容。"),
      ],
    },
    {
      id: "app",
      title: "使用应用写入 U 盘",
      blocks: [
        steps(
          "将 U 盘连接到手机，并打开 Bonk。",
          '选择 "Allow access"，然后接受 Android 的请求。Bonk 只读取以这种方式授权的 U 盘。',
          "选择 U 盘，然后在目录菜单中选择一个系统：链接和哈希值会一并提供。",
        ),
        figure(
          figureEn("android-system"),
          "应用中的目录，已打开 Debian：每个镜像都有版本号、下载按钮和写入按钮。",
          '也可通过 "Catalog" 按钮到达此处："Write this image" 选择该卡片中的镜像。',
        ),
        stepsFrom(
          4,
          '若要使用手机上的文件或 https:// 地址，请改为打开 "Other image or options..."，并提供发布方的 SHA-256。使用地址时必须提供。',
          '阅读摘要，然后选择 "Write and erase this disk"。选定镜像三秒后，该按钮变为可用。',
        ),
        figure(
          figureEn("android-write"),
          "手机上的摘要：镜像、将被清空的磁盘、所有数据都会丢失的警告，以及开始写入的按钮。",
          "名称和容量必须与连接到手机的 U 盘一致。",
        ),
        stepsFrom(6, "在显示结果之前，请勿拔出 U 盘。在此期间可以使用其他应用。"),
        figure(
          figureEn("android-progress"),
          "手机上正在写入：显示已写入的数据量、速度、进度条，以及一个取消按钮。",
          "即使打开了其他应用，也请保持 U 盘连接。",
        ),
        text(
          "手机与计算机一样，会将 Windows ISO 解压到 U 盘：关于 [Windows U 盘](/docs/windows-usb-linux-mac/)的页面说明应选择哪个 ISO。在 Chromebook 上，请先将 U 盘与 Google Play Store 共享。",
        ),
      ],
    },
    {
      id: "termux",
      title: "在 Termux 中通过命令行写入",
      blocks: [
        text(
          "`bonk` 命令可在 Termux 中运行，无需 root，但需要与 Termux 来源相同的 Termux:API 应用。[下载页面](/install/)给出安装方法。查找 U 盘的路径：",
        ),
        ANDROID.devices,
        text(
          "`termux-usb` 向 Android 申请访问权限，然后以该权限运行 Bonk。记下 U 盘的标识符，然后写入目录中的镜像，其标识符 `<ID>` 由 `bonk catalog list` 给出：",
        ),
        ANDROID.list,
        ANDROID.write,
        text(
          "Termux 不会让手机保持唤醒：请在写入前运行 `termux-wake-lock`，写入后运行 `termux-wake-unlock`。",
        ),
      ],
    },
    {
      id: "result",
      title: "预期结果",
      blocks: [
        text(
          "Bonk 给出写入的大小，并说明 U 盘已回读并校验。将 U 盘插入计算机，在开机时打开启动菜单，然后选择该 U 盘。",
        ),
        figure(
          figureEn("android-result"),
          "手机上的结果：写入已完成，U 盘已回读并校验。",
          "现在可以拔出 U 盘。",
        ),
      ],
    },
    {
      id: "errors",
      title: "可能出现的问题",
      blocks: [
        rows(
          [
            "列表中没有 U 盘",
            "访问被拒绝、转接头不能传输数据，或接口不支持外接设备。请拔出 U 盘，重新插入并允许访问。",
          ],
          [
            "`E1003`",
            "U 盘已不在该路径：它曾被拔出。在 Termux 中，`termux-usb -l` 给出新的路径，标识符也随之改变。",
          ],
          ["`E3003`", "解压后的镜像大于 U 盘。"],
          ["`E3005`", "哈希值不一致：未写入任何内容。请重新下载镜像。"],
          ["`E4001`", "写入被中断，例如转接头被拔出。请重新完整写入 U 盘。"],
          [
            "`E4002`",
            "回读的 U 盘与镜像不一致。请不经集线器或换用其他转接头重试，然后换用其他 U 盘。",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "在脚本中",
      blocks: [
        text(
          "`write.sh` 写入 `termux-usb` 交给它的 U 盘；如果列表中不是恰好一个 U 盘，则不写入任何内容。它将结果保存在 `result.json` 中，并使用 `jq` 读取列表：",
        ),
        ANDROID.jq,
        ANDROID.script,
        text(
          "`phone.sh` 与它位于同一文件夹，接受 U 盘的路径和镜像的标识符。它让手机保持唤醒，并以 Bonk 的代码结束：U 盘已写入并回读时为 0，否则为 `bonk explain` 所给出的类别。如果 Android 拒绝访问，代码为 1。",
        ),
        ANDROID.launcher,
        ANDROID.run,
      ],
    },
  ],
};
