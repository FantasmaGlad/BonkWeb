import track from "../../assets/films/write-zh.vtt?url&no-inline";
import { filmEn } from "../../data/films/en";
import type { FilmText } from "../../types/film";

export const filmTextZh: FilmText = {
  film: { ...filmEn, track },
  label: "用 Bonk 写入 U 盘",
  description:
    '计算机上的 Bonk 窗口，没有声音。选中 U 盘，在系统列表中输入 `netinst`，并选择 "Debian 13.8.0 netinst"。摘要列出要清空的磁盘，按钮等待三秒。Bonk 写入镜像并回读，播放速度是实际的 13 倍，直到显示 "WRITE FINISHED"。下面的步骤说明相同的内容，每一步都有一张图片。',
  controls: { play: "播放", pause: "暂停", position: "进度", speed: "速度", full: "全屏" },
};
