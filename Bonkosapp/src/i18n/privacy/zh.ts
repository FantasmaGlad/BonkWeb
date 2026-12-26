import type { PrivacyText } from "../../types/privacy";
import { rows, text } from "../guides/blocks";

export const privacyZh: PrivacyText = {
  intro:
    "Bonk 没有账户、遥测和广告。只有当 Bonk 或浏览器连接到某个服务器时，该服务器才会看到 IP 地址，具体见下文。本政策适用于 Android 应用、窗口程序、命令行以及 bonk-os.app 的各个网站。",
  version: (date) => `${date} 版本`,
  parts: [
    {
      id: "device",
      title: "设备上的数据",
      blocks: [
        text(
          "Bonk 将其设置、目录和下载的镜像保存在设备上。如果设置了代理，其地址和密码也属于设置；Android 备份不包含这些内容。",
        ),
        text(
          "Bonk 读取 U 盘和磁盘的型号、序列号和分区，用于显示它们并保护系统磁盘。这些信息、日志以及 `bonk diagnose` 的报告都留在设备上。",
        ),
        text(
          "卸载 Android 应用会删除其设置和目录。保存在“下载”文件夹中的镜像会一直保留，直到被删除。在电脑上，移除 Bonk 后，设置、目录和镜像仍保留在用户的文件夹中。",
        ),
      ],
    },
    {
      id: "permissions",
      title: "Android 权限",
      blocks: [
        rows(
          ["`INTERNET`", "读取目录并下载所选镜像。"],
          [
            "`FOREGROUND_SERVICE`",
            "应用在后台时继续下载（`FOREGROUND_SERVICE_DATA_SYNC`）或写入（`FOREGROUND_SERVICE_CONNECTED_DEVICE`）。",
          ],
          ["`POST_NOTIFICATIONS`", "显示该操作的进度。"],
          ["`WAKE_LOCK`", "在操作结束前保持设备唤醒。"],
          ["USB", "由用户在 Android 的对话框中针对每个 U 盘授予。"],
        ),
      ],
    },
    {
      id: "connections",
      title: "软件的连接",
      blocks: [
        text(
          "Bonk 仅为读取目录和用户要求的下载而连接，并使用 HTTPS。每个服务器会收到 IP 地址、所请求的路径和 Bonk 的版本。",
        ),
        rows(
          ["`catalog.bonk-os.app`", "已签名的目录、徽标，以及保险库的启动文件。"],
          ["镜像的发布方", "在目录中选择的镜像，或用户提供的地址。适用该发布方的政策。"],
          ["代理或 Tor", "设置后承载所有连接。如果没有响应，Bonk 不会建立任何连接。"],
        ),
      ],
    },
    {
      id: "sites",
      title: "网站与下载",
      blocks: [
        text(
          "这些网站不设置 Cookie，也不加载第三方脚本。浏览器会保存 `bonk-download`，即在首页最后选择的下载项，以及 docs.bonk-os.app 的显示状态。",
        ),
        text(
          "GitHub 托管网站、目录和发布文件；Cloudflare 提供网站、目录和软件包仓库的访问。两者都会处理每个请求的 IP 地址、浏览器和路径，用于传送文件和保护服务。Bonk 的发布者从中只保留每日下载次数，不含任何 IP 地址。",
        ),
        text(
          "它们的日志遵循各自的政策：[GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)、[Cloudflare](https://www.cloudflare.com/privacypolicy/)。",
        ),
      ],
    },
    {
      id: "stores",
      title: "应用商店",
      blocks: [
        text(
          "分发 Bonk 的应用商店按照其自身政策处理其用户的数据。商店可能向 Bonk 的发布者提供统计数据、崩溃报告和公开评价；Bonk 不会向其中添加任何数据。",
        ),
      ],
    },
    {
      id: "messages",
      title: "邮件",
      blocks: [
        text(
          "发送到 bonk-os.app 地址的邮件用于回复；如果邮件报告漏洞，则还用于修复并公布该漏洞。Cloudflare 将其转发给发布者的邮件服务商。事项结束后即删除，也可应要求提前删除。",
        ),
      ],
    },
    {
      id: "rights",
      title: "法律依据与权利",
      blocks: [
        text(
          "对网站的请求和邮件依据正当利益处理，即 GDPR 第 6(1)(f) 条：传送文件、保护服务、处理邮件。不出售任何数据，也不作任何自动化决策。",
        ),
        text(
          "GitHub 和 Cloudflare 设立于美国，并已通过欧盟-美国数据隐私框架（Data Privacy Framework）认证。",
        ),
        text(
          "访问、更正、删除、限制处理和反对的请求请发送至 [support@bonk-os.app](mailto:support@bonk-os.app)。可以向居住国的数据保护机构投诉；在法国为 [CNIL](https://www.cnil.fr/)。",
        ),
      ],
    },
    {
      id: "legal",
      title: "法律声明",
      blocks: [
        rows(
          [
            "发布者和数据控制者",
            "FantasmaGlad，以非职业身份行事的个人（法国第 2004-575 号法律第 1-1 条第 II 款）。",
          ],
          ["联系方式", "[support@bonk-os.app](mailto:support@bonk-os.app)"],
          ["托管方", "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107，美国"],
          ["网络服务", "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107，美国"],
          [
            "Bonk 的许可证",
            "[MIT](https://github.com/FantasmaGlad/Bonk/blob/main/LICENSE)，不提供担保",
          ],
          [
            "变更",
            "在本页公布并注明日期；[早期版本](https://github.com/FantasmaGlad/BonkWeb/commits/main/Bonkosapp/src/i18n/privacy)。",
          ],
        ),
      ],
    },
  ],
};
