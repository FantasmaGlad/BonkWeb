import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesZh: SystemPagesText = {
  labels: {
    hashes: "每个镜像的 SHA-256",
    older: "已停止支持的版本与存档版本",
    noHash: "目录中没有此镜像的 SHA-256。",
    choose: "选择哪个镜像",
    verify: "用发布方的文件核对",
    limits: "限制",
  },
  systems: {
    ubuntu: {
      title: "Ubuntu ISO：SHA-256 与官方链接 | Bonk",
      description:
        "Ubuntu 每个 ISO 的 SHA-256，包括桌面版和服务器版、LTS 和中间版本，适用于 x86_64、ARM64 和 RISC-V，附 Canonical 的链接及写入命令。",
      choose:
        "desktop 镜像启动一个 live 系统，然后将其安装。server 镜像安装一个没有图形界面的系统。LTS 版本获得五年标准安全维护；中间版本获得九个月。raspi 镜像供 Raspberry Pi 开发板使用，需写入 SD 卡。",
      verify:
        "Canonical 将 `SHA256SUMS` 放在镜像旁边，并附上其签名文件 `SHA256SUMS.gpg`，由 Ubuntu CD Image Automatic Signing Key 签名。Canonical 的页面 [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) 给出密钥地址和校验顺序。",
      limits:
        "Canonical 要求桌面版 6 GB 内存和 25 GB 磁盘空间，服务器版 1.5 GB 和 5 GB。其引导加载程序已为 x86_64 和 ARM64 上的 Secure Boot 签名。超过标准支持期的版本仍保留在列表中并标注结束日期：没有 Ubuntu Pro，就不再获得更新。",
    },
    debian: {
      title: "Debian ISO：netinst、live 与 DVD 的 SHA-256 | Bonk",
      description:
        "Debian netinst、DVD 和 live 镜像的 SHA-256，包括当前版本和之前的版本，按处理器分列，每个都附 cdimage.debian.org 上的链接。",
      choose:
        "netinst 镜像包含基本系统，安装期间下载其余部分。DVD 镜像包含更多软件包，适合网络较慢的电脑。live 镜像从 U 盘启动一个桌面（GNOME、KDE、Xfce、Cinnamon、MATE、LXQt 或 LXDE），并可将其安装；Debian 只为 x86_64 发布 live 镜像。",
      verify:
        "cdimage.debian.org 的每个文件夹都包含 `SHA256SUMS` 和 `SHA512SUMS`，签名分别位于 `SHA256SUMS.sign` 和 `SHA512SUMS.sign`。签名密钥及其指纹见 [Verifying authenticity of Debian images](https://www.debian.org/CD/verify)，也在 Debian 密钥环中。",
      limits:
        "自 Debian 13 起，不再提供 32 位 PC 的安装程序：Debian 12 是 i686 的最后一个版本，长期支持至 2028-06-30。文本模式安装需要 512 MB 内存。开启 Secure Boot 时，部分较新的 PC 会拒绝启动 Debian，除非在固件设置中允许 Microsoft 3rd Party UEFI 证书。",
    },
    arch: {
      title: "Arch Linux ISO：当前镜像的 SHA-256 | Bonk",
      description:
        "Arch Linux 当前 x86_64 ISO 的 SHA-256，附官方链接、PGP 签名，以及将其写入 U 盘的准确 Bonk 命令。",
      choose:
        "Arch Linux 为 x86_64 只发布一个安装镜像，每月更新。它启动命令行，用户在其中手动安装系统，软件包在安装过程中下载。已安装的系统通过 pacman 自行更新：新镜像仅对新安装有用。",
      verify:
        "[下载页面](https://archlinux.org/download/) 提供 SHA-256 和 BLAKE2b 哈希值，分别位于 `sha256sums.txt` 和 `b2sums.txt`；ISO 旁的 `.sig` 文件为 PGP 签名。签名密钥通过 WKD 从 archlinux.org 域名获取，使用页面所示的 `sq` 或 `gpg` 命令。",
      limits:
        "此镜像不支持 Secure Boot，启动前需将其关闭，安装后可再设置。安装需要联网。Arch Linux 可在 512 MiB 内存下运行，其安装指南说明 live 系统需要更多内存。",
    },
    fedora: {
      title: "Fedora ISO：各版本的 SHA-256 | Bonk",
      description:
        "Fedora Workstation、KDE、Server、IoT、spin、lab 和 Atomic Desktops 的 SHA-256，适用于 x86_64 和 ARM64，附 Fedora 官方链接。",
      choose:
        "Workstation 使用 GNOME 桌面，KDE 使用 Plasma 桌面；两者都从 U 盘以 live 方式启动。spin 版提供其他桌面，lab 版提供用于单一用途的软件集。Silverblue、Kinoite 及其他 Atomic Desktops 整体更新。Server 和 netinst 镜像直接安装，不启动 live 系统。磁盘镜像用于 ARM 开发板。",
      verify:
        "每个镜像文件夹都包含一个 `CHECKSUM` 文件，该文件自带 OpenPGP 签名。[Fedora 安全页面](https://fedoraproject.org/security/) 提供密钥（位于 `fedora.gpg`），以及在比对哈希值前检查签名的 `sq` 或 `gpgv` 命令。",
      limits:
        "每个 Fedora 版本维护约 13 个月，大约每六个月发布一个新版本。Fedora 建议大多数变体使用 4 GB 内存和 40 GB 磁盘空间。开启 Secure Boot 时，内核会拒绝未经可信密钥签名的模块，例如在本机编译的显卡驱动。",
    },
    linuxmint: {
      title: "Linux Mint ISO：Cinnamon、MATE、Xfce 的 SHA-256 | Bonk",
      description:
        "Linux Mint ISO 文件的 SHA-256：Cinnamon、MATE、Xfce、HWE 和 Debian Edition，涵盖每个受支持的版本，附链接和命令。",
      choose:
        "Cinnamon 是主要版本，MATE 是经典桌面，Xfce 是三者中最轻量的。HWE 或 Edge 镜像带有更新的内核，适用于对标准镜像而言太新的电脑。LMDE 基于 Debian 而非 Ubuntu。每个镜像都先以 live 方式启动，然后安装。",
      verify:
        "镜像站点提供 `sha256sum.txt` 及其签名 `sha256sum.txt.gpg`。签名密钥指纹为 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09。[Linux Mint 安装指南](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) 列出在 Linux、macOS 和 Windows 上的步骤。",
      limits:
        "镜像面向 64 位 PC：自版本 20 起不再提供 32 位镜像。Linux Mint 要求 2 GB 内存和 20 GB 磁盘空间。版本 21 支持至 2027 年 4 月，版本 22 至 2029 年 4 月，版本 27 至 2031 年 4 月。如果 Secure Boot 阻止已安装的系统启动，指南会说明将其关闭。",
    },
    kali: {
      title: "Kali Linux ISO 与 ARM 镜像：SHA-256 | Bonk",
      description:
        "Kali Linux installer、netinst、Purple 和 Raspberry Pi 镜像的 SHA-256，适用于 x86_64 和 ARM64，附 cdimage.kali.org 链接。",
      choose:
        "Kali 推荐 installer 镜像：它包含软件包，无需网络即可安装。netinst 镜像在安装期间下载全部软件包。两者都不启动live 系统。Raspberry Pi 和 Pinebook 镜像可直接启动，需写入 SD 卡。Kali 为渗透测试而设计，不适合作为第一个 Linux 系统。",
      verify:
        "与 ISO 文件并列的 `SHA256SUMS` 有签名 `SHA256SUMS.gpg`，签名密钥的指纹为 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5。[Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) 页面说明如何导入密钥并核对文件。",
      limits:
        "必须关闭 Secure Boot，因为 Kali 内核未签名。默认 Xfce 桌面及其工具需要 2 GB 内存和 20 GB 磁盘空间；无桌面的系统有 128 MB 内存即可启动。live 镜像通过种子（torrent）发布，因此目录未列出它们。",
    },
    opensuse: {
      title: "openSUSE ISO：Tumbleweed 与 Leap 的 SHA-256 | Bonk",
      description:
        "openSUSE Tumbleweed、Leap 和 MicroOS 的 ISO 文件 SHA-256，包括离线和网络安装程序，按处理器分列，附发布方链接。",
      choose:
        "Tumbleweed 是滚动发布版，持续更新。Leap 采用固定版本，自 Leap 16.0 起每个版本支持 24 个月。offline 或 DVD 镜像包含大部分软件包；网络镜像下载所选软件包，需要联网。MicroOS 是用于容器的小型系统，根文件系统只读，并采用原子更新。",
      verify:
        "每个 Tumbleweed ISO 都有 `.sha256` 文件及其签名 `.sha256.asc`；Leap 16.0 的为 `.sha512` 和 `.sha512.asc`。对于 Leap 16.0，上面的 SHA-256 由文件计算得出，该文件的 SHA-512 与发布方公布的一致。[下载页面](https://get.opensuse.org/tumbleweed/) 提供每个镜像的校验和与签名的链接。",
      limits:
        "openSUSE 要求 2 GB 内存和 40 GB 可用磁盘空间。Tumbleweed 快照会在数日内被替换：旧文件的哈希值不再列于此处，文件本身也会从服务器移除。发布方建议不要从其 live 镜像安装，本目录也未收录这些镜像。",
    },
    raspios: {
      title: "Raspberry Pi OS 镜像：Lite 与桌面版的 SHA-256 | Bonk",
      description:
        "64 位 Raspberry Pi OS 镜像（Lite 与桌面版）以及 PC 桌面版镜像的 SHA-256，附 raspberrypi.com 链接和写入命令。",
      choose:
        "桌面镜像适用于带屏幕的 Raspberry Pi。Lite 只有命令行，适用于服务器或无屏幕的开发板。两者均为 64 位，适用于 Raspberry Pi 3、4 和 5。x86_64 镜像是面向普通 PC 的同一桌面；它从 U 盘启动。",
      verify:
        "在 [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/) 上，每个镜像都有自己的文件夹，包含 `.sha256` 文件和 `.sig` 签名。哈希值对应的是压缩文件 `.img.xz`：解压前请先比对。Bonk 直接使用此文件，并在写入时解压。",
      limits:
        "初代 Raspberry Pi、Raspberry Pi 2 和第一代 Zero 需要 32 位版本，本目录未收录。Raspberry Pi 建议桌面版使用 32 GB 卡，Lite 使用 8 GB 卡，且容量须小于 2 TB。首次启动时需要输入用户名和密码。新的主版本需要重新安装，不能原地升级。",
    },
    freebsd: {
      title: "FreeBSD ISO：disc1 与 dvd1 的 SHA-256 | Bonk",
      description:
        "FreeBSD disc1 和 dvd1 镜像的 SHA-256，适用于 amd64、ARM64 和 RISC-V，涵盖受支持的版本与存档版本，附链接和准确命令。",
      choose:
        "disc1 镜像包含在没有网络时安装 FreeBSD 所需的内容：系统、源代码和 ports。dvd1 镜像另外包含窗口管理器和部分应用程序的预编译软件包。安装程序以文本模式运行。两个发布分支同时受支持，各有自己的镜像。",
      verify:
        "每个版本的文件夹都包含 `CHECKSUM.SHA256` 和 `CHECKSUM.SHA512` 文件，每种处理器一份。项目还在每个版本的签名页面上发布这些文件的 PGP 签名版本，例如 [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/)。",
      limits:
        "一个版本在同一分支的下一个版本发布三个月后停止支持；自 FreeBSD 15 起，分支支持四年。amd64 上的安装介质需要 256 MiB 内存。RISC-V 为第 2 级平台。发布方的 boot 和 memstick 镜像未收录在目录中。",
    },
    windows: {
      title: "Windows ISO：SHA-256 与 Microsoft 链接 | Bonk",
      description:
        "Windows 11、LTSC 和 Windows Server 评估版 ISO 文件的 SHA-256，附 Microsoft 零售版 ISO 页面和制作 U 盘的命令。",
      choose:
        "Windows 11 零售版 ISO 来自 Microsoft 页面，需要产品密钥。其他文件为评估版：Windows 11 Enterprise 和 LTSC 为 90 天，Windows Server 为 180 天。Microsoft 将这些评估版提供给 IT 专业人员。IoT LTSC 评估版也提供 ARM64 版本。",
      verify:
        "Microsoft 在 [Windows 11 下载页面](https://www.microsoft.com/en-us/software-download/windows11) 的 Verify your download 部分，按语言列出其零售版 ISO 文件的 SHA-256。对于评估版，上面的哈希值由 Microsoft 的文件计算得出。零售版 ISO 写入时附上其哈希值：`bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`。",
      limits:
        "Windows 11 要求 64 位处理器、4 GB 内存、64 GB 存储、TPM 2.0，以及支持 Secure Boot 的 PC。Bonk 将 ISO 解压到 U 盘，该 U 盘可在 BIOS 和 UEFI 下启动，最大 2 TiB；使用 `--table gpt` 时仅在 UEFI 下启动。Windows 11 Enterprise 评估版过期后，每小时会将电脑关机一次。Windows 10 已于 2025-10-14 结束支持。",
    },
    zorin: {
      title: "Zorin OS ISO：Core、Lite、Education 的 SHA-256 | Bonk",
      description:
        "Zorin OS Core、Lite 和 Education ISO 文件的 SHA-256，用于与发布方帮助页面上的值比对，附链接和写入命令。",
      choose:
        "Core 是供日常使用的免费版本。Education 增加面向学校的软件。Lite 使用 Xfce 桌面，适用于较旧的电脑；发布方计划在 Zorin OS 18 之后停止提供。Pro 由发布方销售，不在目录中。每个版本都可以在安装前从 U 盘试用。",
      verify:
        "Zorin 在帮助页面 [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/) 上公布其当前 ISO 文件的 SHA-256。上面的哈希值由镜像站的文件计算得出：请与该页面比对。",
      limits:
        "Zorin OS 需要 64 位 Intel 或 AMD 处理器和 2 GB 内存，Core 需要 15 GB 磁盘空间，Education 需要 35 GB。没有适用于 ARM 的镜像，Apple silicon 也不例外。Education 需要 16 GB U 盘。Zorin OS 在多数电脑上可在开启 Secure Boot 时启动；对于其余电脑，发布方的帮助说明要求将其关闭。Zorin OS 18 至少更新至 2029 年 6 月。",
    },
    manjaro: {
      title: "Manjaro ISO：KDE、GNOME 与 Xfce 的 SHA-256 | Bonk",
      description:
        "Manjaro ISO 文件（KDE Plasma、GNOME 或 Xfce）及 Manjaro ARM 镜像的 SHA-256，附链接和写入命令。",
      choose:
        "三个官方 x86_64 镜像因桌面而异：KDE Plasma 可深度调整，GNOME 现代简洁，Xfce 轻量。每个都以 live 方式启动，并通过图形安装程序安装。ARM 镜像可直接启动，适用于 Raspberry Pi 4 或通用 ARM64 开发板。",
      verify:
        "在下载服务器上，每个 ISO 在同一地址都有 `.sha256` 文件和 `.sig` 签名：请在上面的链接后加上相应的扩展名。[Manjaro 下载页面](https://manjaro.org/products/download/x86) 通向当前镜像。ARM 镜像仅提供 SHA-1；上面的 SHA-256 由文件计算得出。",
      limits:
        "Manjaro ARM 镜像发布于 2023 年，之后未再发布。Manjaro 是滚动发布版：已安装的系统跟随更新，新 ISO 仅用于新安装。x86_64 镜像无法在 ARM 电脑上启动。Cinnamon、i3 和 Sway 等社区版未收录在目录中。",
    },
    rockylinux: {
      title: "Rocky Linux ISO：minimal、DVD、boot 的 SHA-256 | Bonk",
      description:
        "Rocky Linux minimal、DVD、boot 和 live ISO 文件的 SHA-256，版本 8、9 和 10，适用于 x86_64 和 ARM64，附 Raspberry Pi 镜像。",
      choose:
        "minimal 镜像无需网络即可安装小型服务器。DVD 镜像无需网络即可安装服务器或桌面，大小超过 10 GB。boot 镜像下载要安装的内容。live 镜像启动桌面：Workstation 为 GNOME，KDE 为 Plasma。Raspberry Pi 和 SBC 镜像需写入 SD 卡。",
      verify:
        "每个 ISO 文件夹都包含 `CHECKSUM` 文件及其签名 `CHECKSUM.asc`。每个主版本都有自己的签名密钥：指纹见 [GPG key info](https://rockylinux.org/resources/gpg-key-info)。",
      limits:
        "在 x86_64 上，Rocky Linux 10 需要 x86-64-v3 处理器，至少为 Intel Haswell 或 AMD Excavator。发布方要求文本模式安装有 2 GB 内存，并为每个版本提供十年支持。ARM64 的 minimal、DVD 和 boot ISO 单独写入 U 盘时无法启动：需放入 [Bonk 保险库](/docs/#vault)，保险库在关闭 Secure Boot 时启动。",
    },
    almalinux: {
      title: "AlmaLinux ISO：x86_64、v2 与 ARM64 的 SHA-256 | Bonk",
      description:
        "AlmaLinux 8、9 和 10 ISO 文件的 SHA-256，包括 x86-64-v2 构建版和 Raspberry Pi 镜像，附 repo.almalinux.org 链接。",
      choose:
        "minimal 镜像可离线安装，DVD 包含几乎所有软件包，boot 镜像下载要安装的内容。对于版本 10，当处理器比 x86-64-v3 更旧时，选择 x86-64-v2 镜像。live 镜像启动 GNOME、KDE、MATE 或 Xfce。Raspberry Pi 3 需要文件名中含有 mbr 的镜像。",
      verify:
        "每个 ISO 文件夹中的 `CHECKSUM` 文件都附有自己的签名，`gpg --verify CHECKSUM` 可进行校验。每个版本的密钥位于 repo.almalinux.org，[安装指南](https://wiki.almalinux.org/documentation/installation-guide.html) 给出 Linux、macOS 和 Windows 上的命令。",
      limits:
        "安全支持将于 2029-05-31（版本 8）、2032-05-31（版本 9）和 2035-05-31（版本 10）结束。其他发布方为版本 10 构建的软件可能拒绝在 x86-64-v2 处理器上运行。AlmaLinux 要求 1.5 GB 内存。ARM64 的 minimal、DVD 和 boot ISO 从 [Bonk 保险库](/docs/#vault) 启动，单独写入 U 盘时无法启动。",
    },
    alpine: {
      title: "Alpine Linux ISO：standard 与 virt 的 SHA-256 | Bonk",
      description:
        "Alpine Linux standard、extended 和 virt ISO 文件的 SHA-256，适用于 x86_64、ARM64 和 RISC-V，附链接、GPG 密钥和写入命令。",
      choose:
        "standard 镜像足以开始安装，其余部分另行下载。extended 镜像包含常用软件包和处理器微码，适用于从内存运行的路由器或服务器。virt 镜像内核更小，专为虚拟机设计。三者都启动命令行，在其中用 `setup-alpine` 安装系统。",
      verify:
        "每个 ISO 都有 `.sha256` 文件和 `.asc` 签名。[Alpine 下载页面](https://alpinelinux.org/downloads/) 给出密钥指纹：0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A。Alpine 建议两个文件都从其官方网站获取，而非镜像站。",
      limits:
        "安装时须关闭 Secure Boot，之后可再设置。从 ISO 安装需要 320 MB 内存，已安装的系统需要 128 MB。每个分支支持约两年，其社区软件包支持到下一个分支发布。Alpine 基于 musl 和 BusyBox 构建。",
    },
    nixos: {
      title: "NixOS ISO：graphical 与 minimal 的 SHA-256 | Bonk",
      description:
        "NixOS graphical 和 minimal ISO 文件的 SHA-256，适用于 x86_64 和 ARM64，涵盖每个受支持的版本，附 releases.nixos.org 链接。",
      choose:
        "graphical 镜像启动一个 live 桌面，其图形安装程序提供多种桌面供选择。minimal 镜像更小，带有命令行和救援工具：安装内容需手动写入配置文件。两者均有 x86_64 和 ARM64 版本。",
      verify:
        "[NixOS 下载页面](https://nixos.org/download/) 提供每个镜像的 SHA-256 链接。同一文件位于 ISO 地址后加 `.sha256` 的位置。上面的链接指向一个确切的构建，哈希值也属于该构建：每次频道更新时，网站上的最新版链接都会转而指向更新的构建。",
      limits:
        "NixOS 手册要求关闭 Secure Boot 才能在 UEFI 下启动。ARM64 镜像没有自身的 USB 启动方式：Bonk 以[混合模式](/docs/#hybrid)写入，U 盘仅在 UEFI 下启动。对于单独下载的文件：`bonk disk write <DISK> nixos.iso --mode hybrid --yes`。",
    },
    tails: {
      title: "Tails USB 镜像：SHA-256 与官方链接 | Bonk",
      description:
        "Tails 当前 USB 镜像的 SHA-256，附 tails.net 链接、OpenPGP 签名、所需硬件，以及写入 U 盘的命令。",
      choose:
        "目录包含 USB 镜像，即 Tails 为 U 盘制作的文件。发布方的 ISO 文件用于 DVD 或虚拟机。请使用当前版本：Tails 是一个从 U 盘启动、不在电脑上安装任何内容的 live 系统。",
      verify:
        "[Tails 下载页面](https://tails.net/install/download/) 在浏览器中检查文件，并提供 OpenPGP 签名（`.sig` 文件），由 Tails 签名密钥签名。该页面附有一份对这些方法的分析的链接。哈希值证明文件与所列一致，不能证明文件由谁制作：后者由签名证明。",
      limits:
        "Tails 要求 8 GB 的 U 盘、3 GB 内存和 x86-64 处理器。不支持 Apple silicon、手机、平板或 Raspberry Pi，部分 Nvidia 或 AMD Radeon 显卡无法正常工作。它可在开启 Secure Boot 时启动。将镜像写入已有的 Tails U 盘会清除其持久存储。",
    },
    bazzite: {
      title: "Bazzite ISO：PC、NVIDIA 与掌机版的 SHA-256 | Bonk",
      description:
        "Bazzite ISO 文件的 SHA-256：KDE 或 GNOME、NVIDIA，以及用于掌机和客厅的 Steam 游戏模式，附发布方链接。",
      choose:
        "KDE 和 GNOME 镜像适用于使用 AMD 或 Intel 显卡的台式 PC 或笔记本电脑。nvidia 镜像（发布方称为 nvidia-open）适用于 GTX 16、RTX 及更新的显卡。带 Steam 游戏模式的镜像启动后直接进入 Steam，适用于掌机或连接电视的 PC，并需要 Steam 账户。",
      verify:
        "每个 ISO 都有一个校验和文件，地址为 ISO 自身地址后加 `-CHECKSUM`，其中包含其 SHA-256。镜像会以相同文件名被替换：不同的哈希值可能属于另一个构建。[安装指南](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) 说明如何计算文件的哈希值。",
      limits:
        "Bazzite 只支持 UEFI 启动，需要 8 GB 内存、SSD 上 64 GB 存储，以及支持 Vulkan 1.3 的显卡。开启 Secure Boot 时，需在首次启动时注册 Universal Blue 密钥，密码为 `universalblue`。适用于 GTX 900 和 10 系列显卡的镜像未收录在目录中。最大的镜像需要 16 GB U 盘。",
    },
    mxlinux: {
      title: "MX Linux ISO：Xfce、KDE、Fluxbox 的 SHA-256 | Bonk",
      description:
        "MX Linux Xfce、Xfce AHS、KDE 和 Fluxbox ISO 文件的 SHA-256，附链接、各版本的签名密钥和写入命令。",
      choose:
        "Xfce 是标准版。ahs 镜像提供相同桌面，但固件和显卡驱动更新，适用于较新的硬件，例如第 10 代 Intel 处理器或 AMD Ryzen 显卡。KDE Plasma 同样基于 ahs 构建。Fluxbox 是没有完整桌面的窗口管理器。四者均以 live 方式启动，并附带安装程序。",
      verify:
        "每个 ISO 都有 `.sha256` 文件、签名副本 `.sha256.asc` 和 `.sig` 签名。密钥因版本而异：Xfce 为 9B68A1E8B9B6375C，KDE 为 70938C780679EE98，Fluxbox 为 409C71B3BCFDED0A。完整指纹见 [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/)。",
      limits:
        "镜像面向 64 位 PC。用其他版本的密钥验证签名会失败，即使文件完好。MX Linux 的每月快照未收录在目录中，此处没有其哈希值。文件由 SourceForge 提供，其链接指向镜像站。",
    },
    centos: {
      title: "CentOS Stream ISO：9 与 10 版的 SHA-256 | Bonk",
      description:
        "CentOS Stream 9 和 10 ISO 文件的 SHA-256，包括 DVD、boot 和 live，适用于 x86_64 和 ARM64，按构建日期排列，附 mirror.stream.centos.org 链接。",
      choose:
        "Stream 9 和 10 按构建日期列出：每个镜像的标识符及其文件名标明主版本。DVD 包含软件包，boot 镜像则下载软件包。live 镜像由 Alternative Images 小组制作，可启动 GNOME、KDE、Xfce、MATE 或 Cinnamon，无需安装。",
      verify:
        "ISO 文件夹包含一个 `SHA256SUM` 文件，另外每个镜像还各有一个。live 镜像文件夹另有签名 `SHA256SUM.asc`，由 AltImages 小组的密钥签名。[CentOS 密钥页面](https://www.centos.org/keys/) 给出项目及其小组的密钥。",
      limits:
        "CentOS Stream 9 于 2027-05-31 结束，CentOS Stream 10 于 2030-05-31 结束。CentOS Stream 略早于 Red Hat Enterprise Linux 发布；CentOS Linux 7 和 8 已结束，未收录。构建会被下一个构建替换：不再列出的哈希值可能属于较早日期的构建。DVD 需要 16 GB U 盘，部分需要 32 GB。",
    },
  },
};
