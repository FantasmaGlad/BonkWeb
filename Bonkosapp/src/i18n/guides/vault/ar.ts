import { figureEn } from "../../../data/figures/en";
import { VAULT } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, text } from "../blocks";

export const vaultAr: GuidePageText = {
  title: "وضع عدة ملفات ISO لنظام Linux على وحدة USB واحدة | Bonk",
  description:
    "احفظ عدة صور ISO على وحدة USB واختر إحداها من قائمة عند الإقلاع: الأنظمة المقبولة، وSecure Boot، وBitLocker، والنافذة، وسطر الأوامر، وسكربت.",
  intro:
    "خزنة Bonk وحدة USB تحفظ صور ISO جنبًا إلى جنب، وتُقلع الصورة التي تختارها في قائمة، في BIOS وفي UEFI، مع إيقاف Secure Boot. إضافة نظام تنسخ ملفًا واحدًا، وتبقى الأنظمة الأخرى.",
  parts: [
    {
      id: "need",
      title: "ما يلزم",
      blocks: [
        text(
          "وحدة أكبر من مجموع الصور كلها. التجهيز يمسح الوحدة كلها؛ أما الإضافات اللاحقة فلا تمسح شيئًا.",
        ),
        text(
          "اتصال بالشبكة أثناء التجهيز: يأتي محمّل الإقلاع GRUB من الكتالوج الموقّع، ويتحقق Bonk من قيمة SHA-256 الخاصة به.",
        ),
        text("صور ISO للأنظمة المقبولة، مأخوذة من الكتالوج أو منزّلة من قبل."),
      ],
    },
    {
      id: "systems",
      title: "الأنظمة المقبولة",
      blocks: [
        text(
          "تُقلع القائمة صور live لأنظمة Debian وUbuntu وFedora وللأنظمة المبنية عليها، وLinux Mint وArch Linux وManjaro وGaruda Linux وOpenMandriva وMageia وantiX وMX Linux. وتُقلع أيضًا مثبّت Anaconda (Fedora وRocky Linux وAlmaLinux وCentOS Stream) ومثبّت Agama الخاص بـ openSUSE.",
        ),
        text(
          "يقلع GParted وClonezilla أيضًا من القائمة. أما مثبّت Debian netinst فلا: يرفضه Bonk برمز E7004.",
        ),
        text(
          "يتعرّف Bonk على الصورة من محتواها لا من اسمها، ويبيّن قبل النسخ هل تستطيع القائمة إقلاعها:",
        ),
        VAULT.family,
        text(
          "لا يقلع Windows وNixOS من خزنة، ويحتاج كل منهما إلى وحدة خاصة به: انظر [وحدة Windows](/docs/windows-usb-linux-mac/) و[الوضع المختلط](/docs/#hybrid).",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot وBitLocker",
      blocks: [
        text(
          "أوقف Secure Boot في إعدادات البرنامج الثابت للحاسوب: فشركة Microsoft لا توقّع GRUB الخاص بالخزنة.",
        ),
        text(
          "على حاسوب يشفّر فيه BitLocker نظام Windows، أوقف BitLocker مؤقتًا أولًا، واجعل مفتاح الاسترداد في متناول يدك: فقد يطلبه Windows بعد تغيير Secure Boot.",
        ),
      ],
    },
    {
      id: "window",
      title: "باستخدام النافذة",
      blocks: [
        steps(
          'اختر الوحدة، ثم "Use as a vault (several ISO images)...".',
          'اختر "Prepare as a vault..."، واقرأ التحذير، ثم اختر "Erase and prepare".',
          'اختر "Add an ISO..." لكل صورة. يتحقق Bonk من عائلتها، وينسخها، ثم يعيد قراءتها.',
        ),
        figure(
          figureEn("vault-images"),
          "لوحة الخزنة: صورتان مع حجمهما، Clonezilla وGParted، ثم أزرار إضافة ملف ISO وتحديث GRUB والإغلاق.",
          "تعرض القائمة كل صورة نُسخت وأُعيدت قراءتها: أضف ما تتسع له الوحدة.",
        ),
        text(
          "في تطبيق Android اللوحة نفسها. أضف الصور باستخدام Bonk لا بمدير ملفات: ينسخ Bonk كل صورة في قطعة واحدة، ويسجّل الموضع الذي تحتاجه بعض الأنظمة للإقلاع.",
        ),
      ],
    },
    {
      id: "command-line",
      title: "في سطر الأوامر",
      blocks: [
        text("جهّز الوحدة، وهذا يمسحها:"),
        VAULT.init,
        text("أضف صورة من الكتالوج. ينزّلها Bonk، ويتحقق من قيمة SHA-256 الخاصة بها، ثم ينسخها:"),
        VAULT.image,
        text(
          "أو ملفًا منزّلًا من قبل. لا يأخذ `bonk vault add` أي قيمة تحقق: قارن أولًا قيمة التحقق للملف بالقيمة التي يعطيها الناشر.",
        ),
        VAULT.file,
        text("اعرض ما في الخزنة:"),
        VAULT.list,
        text(
          "إزالة صورة، وتحديث GRUB، والوحدات التي تتجاوز 2 TiB موجودة في [مرجع الخزنة](/docs/#vault).",
        ),
      ],
    },
    {
      id: "result",
      title: "النتيجة المتوقعة",
      blocks: [
        text(
          "يعطي `bonk vault list` اسم كل صورة وحجمها. وعند الإقلاع من الوحدة، يعرض الحاسوب قائمة الخزنة: اختر صورة، فيتبعها إقلاعها الخاص.",
        ),
      ],
    },
    {
      id: "errors",
      title: "ما قد يفشل",
      blocks: [
        rows(
          [
            "`E7004`",
            "لا تستطيع القائمة إقلاع ملف ISO هذا. اكتبه على وحدة خاصة به باستخدام `bonk disk write`.",
          ],
          ["`E7005`", "لا توجد مساحة خالية متواصلة تكفي لملف ISO. أزل صورة، أو جهّز وحدة أكبر."],
          ["`E7006`", "يوجد ملف ISO بهذا الاسم في الخزنة من قبل."],
          [
            "`E7003`",
            "الوحدة ليست خزنة، أو وحدة التخزين فيها تالفة. يجهّز `bonk vault init` وحدة USB، ويمسحها.",
          ],
          [
            "`E3009`",
            "لا يمكن قراءة الكتالوج، فلا يمكن جلب GRUB. يعرض `bonk network check` المسار المستعمل.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "في سكربت",
      blocks: [
        text(
          "يأخذ `vault.sh` الوحدة، ثم معرّفات صور الكتالوج. ينزّل أولًا كل صورة ويتحقق من قيمة SHA-256 الخاصة بها، ثم يمسح الوحدة ويضيف الصور. ويتوقف عند أول خطأ برمز Bonk؛ وتبقى نتائج JSON في المجلد. ويعني الرمز 0 أن كل صورة نُسخت وأُعيدت قراءتها.",
        ),
        VAULT.script,
        VAULT.run,
      ],
    },
  ],
};
