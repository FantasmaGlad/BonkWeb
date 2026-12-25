import { TERMUX_BURN, TERMUX_DEVICES } from "../../../data/termux";
import type { Guide } from "../../../types/guide";

export const burnZh: Guide = {
  id: "burn",
  title: "刻录 CD、DVD 或 BD",
  summary: "在 Linux 上，以及在 Android 上配合 USB 刻录机使用。",
  blocks: [
    {
      kind: "text",
      text: "Bonk 将镜像刻录到光盘上，然后回读光盘并与镜像比对。Linux 在窗口和命令行中完成刻录，Android 在 Bonk 应用和 Termux 中完成刻录。中断的刻录会使一次性写入光盘无法使用。",
    },
    {
      kind: "steps",
      items: [
        "插入光盘并打开 Bonk。窗口在磁盘之后列出刻录机，每台刻录机都显示其中的光盘；Android 授予访问权限后，应用会列出 USB 刻录机。",
        '选择刻录机，然后在目录菜单中选择一个系统，目录只保留能放入该光盘的镜像。若要使用本设备上的文件，请改为打开 "Other image or options..."；https:// 地址会被拒绝。',
        '阅读摘要和警告。在选定镜像三秒后，"Burn this disc" 按钮变为可用。',
        "Bonk 刻录光盘，然后回读。",
      ],
    },
    {
      kind: "text",
      text: "在命令行中，`bonk list` 会在磁盘之后列出光驱，显示每台光驱的类型、状态以及其中光盘的卷名。请记下您的稳定标识符，下文写作 `<DRIVE>`。`--image` 会下载目录中的镜像、校验后再刻录：",
    },
    { kind: "command", value: "bonk burn <DRIVE> --image <ID> --yes" },
    { kind: "text", text: "也可以使用文件，刻录前会与其发布的哈希值比对：" },
    { kind: "command", value: "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes" },
    {
      kind: "text",
      text: "不加 `--yes` 时，Bonk 不会刻录任何内容。`--dry-run` 检查光驱、光盘和镜像，但不做写入。",
    },
    {
      kind: "text",
      text: "`--erase` 会先清空含有数据的可擦写 CD-RW 或 DVD-RW，然后再刻录。DVD+RW、DVD-RAM、BD-RE 以及处于受限覆写模式的 DVD-RW 无需此选项即可直接覆写。",
    },
    {
      kind: "text",
      text: "`--test` 在关闭激光的情况下执行完整的刻录过程，不写入任何内容。它需要空白的 CD-R、CD-RW 或 DVD-R，且仅限单份副本，并且不能与 `--erase` 同用。",
    },
    {
      kind: "text",
      text: "`--speed 4` 要求光驱以 4 倍速运行；不指定时由光驱自行选择。`--copies 3` 刻录三张光盘：每张刻录完成后，托盘弹出，Bonk 等待下一张空白光盘。`--no-verify` 可跳过回读。",
    },
    {
      kind: "text",
      text: '窗口和应用在刻录面板中显示擦除复选框，其他选项位于 "Other image or options..." 下。',
    },
    {
      kind: "text",
      text: "在 Termux 中，`termux-usb` 给出刻录机的路径，然后以可访问该设备的方式运行 Bonk：",
    },
    { kind: "command", value: TERMUX_DEVICES },
    { kind: "command", value: TERMUX_BURN },
    {
      kind: "text",
      text: "Termux 不会让手机保持唤醒：请在刻录前运行 `termux-wake-lock`，刻录后运行 `termux-wake-unlock`。",
    },
    {
      kind: "text",
      text: "以下情况会在写入前被拒绝：没有光盘的光驱、压制光盘或 Bonk 不支持刻录的类型、已刻录的光盘、未加 `--erase` 时含有数据的可擦写光盘（E2006），以及大于光盘的镜像（E3003）。目录中不是光盘镜像的镜像同样会被拒绝；`--anyway` 会将其字节作为文件刻录，此时光盘可能无法启动。",
    },
  ],
};
