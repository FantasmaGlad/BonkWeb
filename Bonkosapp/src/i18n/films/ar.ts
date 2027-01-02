import track from "../../assets/films/write-ar.vtt?url&no-inline";
import { filmEn } from "../../data/films/en";
import type { FilmText } from "../../types/film";

export const filmTextAr: FilmText = {
  film: { ...filmEn, track },
  label: "كتابة وحدة USB باستخدام Bonk",
  description:
    'نافذة Bonk على حاسوب، دون صوت. تُحدَّد الوحدة، ويُكتب `netinst` في قائمة الأنظمة، ويُختار "Debian 13.8.0 netinst". يذكر الملخص القرص الذي سيُمسح، وينتظر الزر ثلاث ثوانٍ. يكتب Bonk الصورة ويعيد قراءتها، أسرع من الواقع بـ 13 مرة، حتى تظهر "WRITE FINISHED". وتقول الخطوات أدناه الشيء نفسه، مع صورة لكل خطوة.',
  controls: {
    play: "تشغيل",
    pause: "إيقاف مؤقت",
    position: "الموضع",
    speed: "السرعة",
    full: "ملء الشاشة",
  },
};
