const WINDOW = { width: 2400, height: 1600, footer: 1420, density: 2 };
const PHONE = { width: 1080, height: 2160, footer: 2060, density: 3 };

const both = (box) => ({ en: box, fr: box });
const panel = (height) => both({ x: 784, y: 200, width: 1584, height });
const start = (width, height, y = 200) => ({ x: 784, y, width, height });

const inWindow = (wide, narrow) => ({ capture: WINDOW, themes: ["light", "dark"], wide, narrow });
const onPhone = (shot, y, height) => ({
  capture: PHONE,
  themes: ["light"],
  shot,
  wide: both({ x: 0, y, width: 1080, height }),
});

export const FIGURES = {
  "write-drive": inWindow(
    both({ x: 0, y: 0, width: 2400, height: 880 }),
    both({ x: 28, y: 204, width: 744, height: 220 }),
  ),
  "write-system": inWindow(panel(812), both(start(800, 812))),
  "write-summary": inWindow(panel(808), { en: start(824, 236, 748), fr: start(1000, 236, 748) }),
  "write-progress": inWindow(panel(260), both(start(704, 56, 230))),
  "write-verify": inWindow(panel(260), both(start(704, 56, 230))),
  "write-done": inWindow(panel(288), { en: start(778, 48, 230), fr: start(724, 48, 230) }),
  "windows-system": inWindow(panel(832), both(start(1020, 832))),
  "windows-file": inWindow(panel(1024), both(start(1000, 1024))),
  "vault-images": inWindow(panel(284), both(start(820, 284))),
  "android-system": onPhone("5_system", 96, 1638),
  "android-write": onPhone("1_disk", 180, 1869),
  "android-progress": onPhone("2_writing", 96, 1410),
  "android-result": onPhone("3_result", 96, 1551),
};
