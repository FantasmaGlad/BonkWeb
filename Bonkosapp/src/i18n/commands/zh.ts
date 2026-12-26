export const commandTextsZh: Record<string, string> = {
  "Allows non-system internal disks (stronger warning)": "允许非系统内部磁盘（警告更强）",
  "Also offers non-system internal disks (stronger warning)": "同时提供非系统内部磁盘（警告更强）",
  "Also shows disks that are excluded or hidden, with the reason":
    "同时显示被排除或隐藏的磁盘，并说明原因",
  "Also writes the log to this file (appends)": "同时将日志写入此文件（追加）",
  "Burn speed as a multiple of the 1x speed of the disc, 4 for 4x; by default the drive chooses":
    "刻录速度，以光盘 1x 速度的倍数表示，4 表示 4x；默认由光驱选择",
  "Burns N discs: after each one is read back, the tray opens and the burn waits for the next blank disc [default: 1]":
    "刻录 N 张光盘：每张光盘回读后，托盘打开，刻录等待下一张空白光盘 [默认值：1]",
  "Burns a catalog image even when it is not a disc image: its bytes are burned as a file, and the disc may not start; refused with a file":
    "即使目录中的镜像不是光盘镜像，也进行刻录：其字节作为文件刻录，光盘可能无法启动；与文件同用时会被拒绝",
  "Burns an image to a blank CD, DVD or BD, then reads it back":
    "将镜像刻录到空白 CD、DVD 或 BD，然后回读",
  "Burns with the laser off: the drive runs the whole burn and writes nothing; takes a blank CD-R, CD-RW or DVD-R, without --erase and for a single copy":
    "关闭激光进行刻录：光驱执行整个刻录过程，但不写入任何内容；需要空白 CD-R、CD-RW 或 DVD-R，不加 --erase，且只刻录一份",
  "Catalog address (`BONK_CATALOG_URL`); its signature is checked wherever it comes from; refused with a file":
    "目录地址（`BONK_CATALOG_URL`）；无论来自何处，都会检查其签名；与文件同用时会被拒绝",
  "Catalog address; its signature is checked wherever it comes from":
    "目录地址；无论来自何处，都会检查其签名",
  "Compares a disk, or the disc in an optical drive, with an image, without writing anything":
    "将磁盘或光驱中的光盘与镜像比对，不写入任何内容",
  "Confirms like --yes, and allows an internal disk admitted by --show-internal, without asking. Never a system disk: the safety filter always wins":
    "与 --yes 一样进行确认，并允许 --show-internal 所接纳的内部磁盘，不再提问。从不允许系统磁盘：安全过滤器始终优先",
  "Confirms the burn: without --yes, Bonk does nothing (it never asks)":
    "确认刻录：不加 --yes 时，Bonk 不执行任何操作（它从不提问）",
  "Confirms the repair": "确认修复",
  "Confirms the write: without --yes or --force, Bonk does nothing (it never asks)":
    "确认写入：不加 --yes 或 --force 时，Bonk 不执行任何操作（它从不提问）",
  "Describes the burn without writing to the disc": "描述刻录过程，不写入光盘",
  "Describes what would be done, without writing to the drive; a URL is still downloaded to the cache, as the analysis needs the image":
    "描述将要执行的操作，不写入 U 盘；地址仍会下载到缓存，因为分析需要镜像",
  "Detailed log (-v), then very detailed (-vv), on standard error":
    "详细日志（-v），更详细的日志（-vv），输出到标准错误",
  "Does not read the disc back after burning": "刻录后不回读光盘",
  "Does not read the drive back after a raw write; a Windows drive is always read back file by file":
    "原始写入后不回读 U 盘；Windows U 盘始终逐个文件回读",
  "Does not repair the backup GPT after writing": "写入后不修复备份 GPT",
  "Download directory": "下载文件夹",
  "Downloads folder; by default the user's cache folder": "下载文件夹；默认为用户的缓存文件夹",
  "Downloads folder; by default the user's cache folder; refused with a file":
    "下载文件夹；默认为用户的缓存文件夹；与文件同用时会被拒绝",
  "Erases a rewritable disc that holds data, then burns it": "擦除含有数据的可擦写光盘，然后刻录",
  "Evaluates the disk in test mode: virtual disks allowed": "以测试模式评估磁盘：允许虚拟磁盘",
  "Evaluates the disk, also offering non-system internal disks": "评估磁盘，同时提供非系统内部磁盘",
  "File to take as the image in a zip or 7z archive that holds several":
    "zip 或 7z 归档包含多个文件时，要作为镜像的文件",
  "Folder of the catalog copy; by default the user's cache folder; refused with a file":
    "目录副本所在的文件夹；默认为用户的缓存文件夹；与文件同用时会被拒绝",
  "Image file to burn; --image takes one from the catalog instead":
    "要刻录的镜像文件；--image 则从目录中获取镜像",
  "Image of the signed catalog (`bonk catalog list`): downloaded into the cache, checked, then burned; an image larger than the disc is refused before the download":
    "已签名目录中的镜像（`bonk catalog list`）：下载到缓存，经过检查，然后刻录；大于光盘的镜像在下载之前即被拒绝",
  "Image of the signed catalog (`bonk catalog list`): the disc in an optical drive is compared with its signed size and SHA-256, and nothing is downloaded":
    "已签名目录中的镜像（`bonk catalog list`）：将光驱中的光盘与其已签名的大小和 SHA-256 比对，不下载任何内容",
  "Image to write: a file (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; the format is detected from its content) or an https:// URL to download (http:// only on this computer: localhost, 127.0.0.1, [::1]), with its checksum":
    "要写入的镜像：文件（.img、.iso、.gz、.xz、.zst、.bz2、.zip、.7z、.vhd、.vhdx、.qcow2、.vmdk；格式根据内容识别）或要下载的 https:// 地址（http:// 仅限本计算机：localhost、127.0.0.1、[::1]），并附其哈希值",
  "JSON output, for scripts": "JSON 输出，用于脚本",
  "Keeps one architecture, as the catalog names it (x86_64, aarch64, i686, riscv64)":
    "只保留一种架构，使用目录中的名称（x86_64、aarch64、i686、riscv64）",
  "Keeps one base of the catalog (debian, arch)": "只保留目录中的一个基础发行版（debian、arch）",
  "Keeps one desktop (gnome, kde, none)": "只保留一种桌面（gnome、kde、none）",
  "Keeps one life cycle: lts, stable, end_of_life, archive":
    "只保留一种生命周期：lts、stable、end_of_life、archive",
  "Keeps one medium (usb, sd, optical)": "只保留一种介质（usb、sd、optical）",
  "Keeps one system (ubuntu)": "只保留一个系统（ubuntu）",
  "Keeps one usage category of the catalog (office, server)":
    "只保留目录中的一个用途类别（office、server）",
  "Keeps only the result: no automatic progress line (`--progress json` still applies), and only errors in the log":
    "只保留结果：不显示自动进度行（`--progress json` 仍然有效），日志中只保留错误",
  "Keeps the images that start from this disk, or that burn to the disc of this optical drive and fit on it (identifiers: `bonk list`)":
    "只保留可以从此磁盘启动的镜像，或可以刻录到此光驱中的光盘且容纳得下的镜像（标识符：`bonk list`）",
  "Keeps the images whose system or image name holds every word, any case or accent (kubuntu)":
    "只保留系统名或镜像名包含所有词的镜像，不区分大小写和重音符号（kubuntu）",
  "Lists kept images, unfinished downloads included": "列出保留的镜像，包括未完成的下载",
  "Lists the disks Bonk can write to, then, on Linux and in Termux, the optical drives with the disc each one holds (read only)":
    "列出 Bonk 可以写入的磁盘；在 Linux 和 Termux 上，随后列出光驱及其中的光盘（只读）",
  "Lists the images of the signed catalog": "列出已签名目录中的镜像",
  "Log format: text, or one JSON event per line [possible values: text, json]":
    "日志格式：文本，或每行一个 JSON 事件 [可选值：text, json]",
  "Logs each block access (offset, duration, checksum), `=metadata` by default; `=data` adds the first bytes, for an image file only":
    "记录每次块访问（偏移、时长、校验和），默认为 `=metadata`；`=data` 会加上最前面的字节，仅限镜像文件",
  "Missing rights to unmount the disc: auto (asks the system) or never (the caller's rights only)":
    "缺少卸载光盘的权限时：auto（向系统申请）或 never（只使用调用者的权限）",
  "Missing rights: auto (asks the system) or never (the caller's rights only)":
    "缺少权限时：auto（向系统申请）或 never（只使用调用者的权限）",
  "Name to keep a downloaded address under, when the address does not end with it (a share link)":
    "地址末尾不是文件名（分享链接）时，保存下载内容所用的名称",
  "Never opens the window: without a command, shows help and fails, for scripts":
    "从不打开窗口：不带命令时显示帮助并以失败结束，用于脚本",
  "No color in the help and usage errors": "帮助和用法错误不使用颜色",
  "Order: system, released, name, size": "排序：system、released、name、size",
  "Partition table of a Windows drive: mbr boots in BIOS and UEFI (up to 2 TiB), gpt in UEFI only [default: mbr] [possible values: gpt, mbr]":
    "Windows U 盘的分区表：mbr 可在 BIOS 和 UEFI 下启动（最大 2 TiB），gpt 仅在 UEFI 下启动 [默认值：mbr] [可选值：gpt, mbr]",
  "Progress: auto, json (one event per line) or none": "进度：auto、json（每行一个事件）或 none",
  "Published SHA-256 checksum of this file: checked before burning":
    "此文件已发布的 SHA-256 哈希值：在刻录之前检查",
  "Published SHA-256 checksum of this file: checked before touching the drive":
    "此文件已发布的 SHA-256 哈希值：在触碰 U 盘之前检查",
  "Published checksum file (SHA256SUMS), path or https:// URL: the checksum is looked up by image name":
    "已发布的哈希值文件（SHA256SUMS），路径或 https:// 地址：按镜像名称查找哈希值",
  "Reference image; required for a disk, replaced by --image for a disc of the catalog":
    "参考镜像；用于磁盘时必须提供，用于目录中的光盘时由 --image 代替",
  "Removes kept images, or only the one with the given hash; a URL will be downloaded again at the next write":
    "删除保留的镜像，或只删除具有给定哈希值的镜像；地址会在下次写入时重新下载",
  "Repairs the GPT of a disk or image": "修复磁盘或镜像的 GPT",
  "Replays a captured listing (`bonk diagnose --capture`) instead of reading this system: reading, `--dry-run` and `--simulate` only, never writes to a disk":
    "重放已捕获的磁盘枚举（`bonk diagnose --capture`），而不读取本系统：仅限读取、`--dry-run` 和 `--simulate`，从不写入磁盘",
  "Result as JSON": "以 JSON 输出结果",
  "SHA-256 of the one image to remove; without it, all are removed":
    "要删除的单个镜像的 SHA-256；不提供时，全部删除",
  "Says what would be removed, without removing anything": "说明将要删除的内容，不删除任何内容",
  "Says whether anything needs repair, without writing anything":
    "说明是否有需要修复的内容，不写入任何内容",
  "Sends all network traffic through this proxy instead of the `proxy` setting (`BONK_PROXY`, `bonk config set proxy`): socks5h://, http:// or https://, user:password@ allowed; socks5h:// for Tor. Never falls back to a direct connection":
    "让所有网络流量经过此代理，取代 `proxy` 设置（`BONK_PROXY`、`bonk config set proxy`）：socks5h://、http:// 或 https://，可带 user:password@；Tor 使用 socks5h://。从不改用直接连接",
  "Shows each step and the end in the system's notifications (Linux, Windows)":
    "在系统通知中显示每个步骤和结束（Linux、Windows）",
  "Shows the details of a disk (read only)": "显示磁盘的详细信息（只读）",
  "Size of the target image created by --simulate (decimal or 0x...); by default the source image's size when raw":
    "--simulate 所创建目标镜像的大小（十进制或 0x...）；源镜像为原始格式时，默认为源镜像的大小",
  "Stable disk identifier (see `bonk list --all`), its path (`/dev/sdb`), an image file or its https:// address":
    "磁盘的稳定标识符（见 `bonk list --all`）、其路径（`/dev/sdb`）、镜像文件或其 https:// 地址",
  "Stable disk identifier (see `bonk list`); with --simulate, path of the target image file":
    "磁盘的稳定标识符（见 `bonk list`）；使用 --simulate 时，为目标镜像文件的路径",
  "Stable identifier of the disk or of the optical drive (see `bonk list`); with --simulate, path of the target image file":
    "磁盘或光驱的稳定标识符（见 `bonk list`）；使用 --simulate 时，为目标镜像文件的路径",
  "Stable identifier of the optical drive (see `bonk list`)": "光驱的稳定标识符（见 `bonk list`）",
  "Test mode: allows virtual disks": "测试模式：允许虚拟磁盘",
  "Test mode: allows virtual disks (loop, zram, virtual machine)":
    "测试模式：允许虚拟磁盘（loop、zram、虚拟机）",
  "The target is an image file (created if missing, with --size), not a disk: replays the operation without hardware":
    "目标是镜像文件（不存在时按 --size 创建），而不是磁盘：无需硬件即可重演操作",
  "Writes a catalog image even where it does not start from a drive: its bytes are written as they are, and the drive may not start; refused with a file":
    "即使目录中的镜像不能从 U 盘启动，也写入它：按原样写入其字节，U 盘可能无法启动；与文件同用时会被拒绝",
  "Writes an image of the signed catalog (bonk catalog list): link and hash come from it":
    "写入已签名目录中的镜像（bonk catalog list）：链接和哈希值都来自目录",
  "Writes an image to a disk, then verifies it (`--simulate`: to an image file)":
    "将镜像写入磁盘，然后校验（`--simulate`：写入镜像文件）",
  "auto: analyzes the image, extracts a Windows ISO and refuses what would not boot; raw: writes the bytes as they are; extract: requires a Windows ISO; hybrid: makes a DVD-only ISO start from the drive":
    "auto：分析镜像，解压 Windows ISO，并拒绝无法启动的镜像；raw：按原样写入字节；extract：要求 Windows ISO；hybrid：使仅适用于 DVD 的 ISO 能从 U 盘启动",
};
