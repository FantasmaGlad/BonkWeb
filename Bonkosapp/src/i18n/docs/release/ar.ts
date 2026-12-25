import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseAr: Guide = {
  id: "release",
  title: "التحقق من تنزيل Bonk",
  summary: "قيم التحقق الموقّعة ومصدر البناء لكل إصدار.",
  blocks: [
    {
      kind: "text",
      text: `تتحقق مديرو الحزم وسكربتات التثبيت مما تنزّله. لملف نُزّل يدويًا، خذ \`SHA256SUMS\` و\`SHA256SUMS.asc\` و\`bonk-release-key.asc\` من [الإصدار](${RELEASES}) نفسه. في Linux، داخل مجلد الملفات:`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `يكون التوقيع صحيحًا عندما يعرض \`gpg\` البصمة \`${RELEASE_CHECK.fingerprint}\`. ثم يجيب الأمر الأخير بـ OK لكل ملف منزّل. في Windows، يعطي \`Get-FileHash\`، وفي macOS، يعطي \`shasum -a 256\` القيمة التي تُقارن بسطرها في \`SHA256SUMS\`.`,
    },
    {
      kind: "text",
      text: "يذكر المصدر الـ commit الأصلي وسير العمل الذي بنى الملف. يتحقق منه سطر أوامر GitHub بعد تسجيل الدخول:",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
