import { figureEn } from "../../../data/figures/en";
import { RETAIL_PAGE, REVOCATION_PAGE, WINDOWS } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const windowsAr: GuidePageText = {
  title: "إنشاء وحدة USB لتثبيت Windows 11 من Linux أو Mac | Bonk",
  description:
    "حوّل ملف ISO لنظام Windows 11 أو LTSC أو Server إلى وحدة تثبيت من Linux أو macOS: MBR أو GPT، وSecure Boot، وملف install.wim فوق 4 GiB، وسكربت.",
  intro:
    "يستخرج Bonk ملف ISO الخاص بـ Windows على وحدة USB تبدأ المثبّت، من Linux أو macOS كما من Windows. لا يكفي نسخ بايتات هذا الملف: فشركة Microsoft تصنعه لـ DVD، ووحدة كهذه لا تقلع.",
  parts: [
    {
      id: "need",
      title: "ما يلزم",
      blocks: [
        text(
          "Bonk من [صفحة التنزيل](/install/). في macOS توجد النافذة في ملف .dmg، ويأتي سطر الأوامر من Homebrew أو من سكربت التثبيت.",
        ),
        text(
          "وحدة أكبر من ملف ISO: 16 GB عندما يتجاوز الملف 8 GB، كبعض الملفات الحديثة. الكتابة تمسح الوحدة كلها.",
        ),
        text("ملف ISO لنظام Windows، من نسخة البيع أو نسخة التقييم."),
      ],
    },
    {
      id: "iso",
      title: "أي ملف ISO تأخذ",
      blocks: [
        rows(
          [
            "نسخة البيع",
            `ملف ISO لنظام Windows 11 من [صفحة Microsoft](${RETAIL_PAGE})، لمعالجات x64. يحمل عدة إصدارات، ومفتاح المنتج يختار أحدها. وتعطي الصفحة نفسها قيمة SHA-256 حسب اللغة.`,
          ],
          [
            "نسخة التقييم",
            "Windows 11 Enterprise وLTSC لمدة 90 يومًا، وWindows Server لمدة 180 يومًا. يحمل الكتالوج روابطها، فينزّلها Bonk بنفسه.",
          ],
        ),
        text("تعرض [صفحة Windows](/images/windows/) صور الكتالوج مع قيم SHA-256."),
      ],
    },
    {
      id: "window",
      title: "كتابة الوحدة باستخدام النافذة",
      blocks: [
        steps(
          "صِل الوحدة وافتح Bonk. في macOS اسمح بالوصول إلى وحدات التخزين القابلة للإزالة عندما يطلب النظام ذلك.",
          'اختر الوحدة. لنسخة التقييم، اختر Windows من قائمة الكتالوج. ولملف ISO من نسخة البيع، افتح "Other image or options..."، واختر الملف والصق قيمة SHA-256 الخاصة به.',
        ),
        figure(
          figureEn("windows-system"),
          "قائمة الأنظمة مفتوحة على البحث windows: نسخ تقييم من Windows Server وWindows 11 LTSC، كل منها مع مدتها.",
          "لنسخة التقييم: اكتب `windows`، ثم اختر سطر الإصدار.",
        ),
        figure(
          figureEn("windows-file"),
          "الخيارات مفتوحة: حقل مسار ملف ISO، وحقل قيمة SHA-256 الخاصة به، ومربع وحدة Windows محدّدًا من أجل جدول MBR.",
          'لملف ISO من نسخة البيع: يفتح "Choose the image..." الملف، وتوضع قيمة SHA-256 الخاصة به في الحقل الثاني.',
        ),
        stepsFrom(
          3,
          'أبقِ المربع "Windows drive: MBR table" محدّدًا، إلا إذا كان الحاسوب يحتاج إلى GPT.',
          'اختر "Write and erase this disk"، ثم اقبل الإذن الذي يطلبه النظام.',
        ),
      ],
    },
    {
      id: "command-line",
      title: "كتابتها من سطر الأوامر",
      blocks: [
        text("دوّن معرّف الوحدة، ثم اكتب ملف ISO مع قيمة التحقق المنشورة له:"),
        WINDOWS.disks,
        WINDOWS.write,
        text("لنسخة التقييم، خذ معرّفها من الكتالوج:"),
        WINDOWS.evaluations,
        WINDOWS.image,
        text(
          "يتعرّف Bonk على ملف ISO الخاص بـ Windows من محتواه ويستخرجه دون الحاجة إلى أي خيار. ويشترط `--mode extract` ذلك: فتُرفض عندها أي صورة أخرى.",
        ),
      ],
    },
    {
      id: "table",
      title: "MBR أو GPT",
      blocks: [
        rows(
          [
            "MBR",
            "الخيار الافتراضي. تقلع الوحدة في UEFI وفي BIOS، حتى 2 TiB. وتقلع صورة ARM64 في UEFI فقط.",
          ],
          ["GPT", "تقلع الوحدة في UEFI فقط. ألغِ تحديد المربع في النافذة، أو أعطِ `--table gpt`."],
        ),
        text("يخص هذا الاختيار وحدة التثبيت. أما جدول القرص الداخلي فيقرره مثبّت Windows."),
      ],
    },
    {
      id: "large-file",
      title: "ملف install.wim فوق 4 GiB",
      blocks: [
        text(
          "يهيّئ Bonk الوحدة بنظام FAT32، الذي لا يحمل ملفًا بحجم 4 GiB أو أكثر. لذلك يُقسم ملف `install.wim` الأكبر إلى `install.swm` و`install2.swm` وهكذا، وهو تنسيق يقرؤه مثبّت Windows. تُنسخ البيانات دون إعادة ضغطها، وتُعاد قراءة كل ملف.",
        ),
        text(
          "ملف `install.esd` المصمت بحجم 4 GiB أو أكثر لا يمكن تقسيمه هكذا: يُرفض ملف ISO بالرمز E3002. وملف ISO من Microsoft للنسخة نفسها من Windows يجنّب ذلك.",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot",
      blocks: [
        text(
          "يمكن أن يبقى Secure Boot مفعّلًا: يُنسخ محمّل الإقلاع من ملف ISO دون تغيير، بتوقيع Microsoft. ويسمّي Bonk شهادته في نهاية الكتابة، وفي الحقل `secure_boot` من نتيجة JSON.",
        ),
        text(
          `هناك ثلاث حالات يرفض فيها الحاسوب الإقلاع من الوحدة. المحمّل الموقّع بشهادة Microsoft Windows Production PCA 2011 لا يبدأ على حاسوب أبطل هذه الشهادة. والمحمّل الموقّع بشهادة Windows UEFI CA 2023 لا يبدأ على حاسوب لا يعرف برنامجه الثابت هذه الشهادة. والمحمّل الأقدم من الإصدار الأدنى المسجّل في البرنامج الثابت (SVN) لا يبدأ أيضًا، حتى لو كان موقّعًا بشهادة Windows UEFI CA 2023: انظر [صفحة Microsoft](${REVOCATION_PAGE}). في الحالتين الأوليين، خذ ملف ISO يحمل محمّله الشهادة الأخرى، أو أوقف Secure Boot أثناء التثبيت؛ وفي الثالثة، خذ ملف ISO أحدث.`,
        ),
        text(
          "على حاسوب يشفّر فيه BitLocker نظام Windows، أوقف BitLocker مؤقتًا قبل إيقاف Secure Boot، واجعل مفتاح الاسترداد في متناول يدك: فقد يطلبه Windows بعد تغيير Secure Boot.",
        ),
      ],
    },
    {
      id: "result",
      title: "النتيجة المتوقعة",
      blocks: [
        text(
          "يعطي Bonk الحجم المكتوب، ويذكر أن كل ملف أُعيدت قراءته وجرى التحقق منه، ويسمّي البرامج الثابتة التي تقلع فيها الوحدة. وعند الإقلاع من الوحدة، يعرض الحاسوب مثبّت Windows.",
        ),
      ],
    },
    {
      id: "errors",
      title: "ما قد يفشل",
      blocks: [
        rows(
          [
            "`E3005`",
            "قيمة التحقق تختلف عن القيمة المعطاة: لم يُكتب شيء. تعطي Microsoft قيمة تحقق لكل لغة.",
          ],
          ["`E3006`", "مع `--mode extract`، الملف ليس ملف ISO لتثبيت Windows."],
          ["`E3003`", "الوحدة أصغر من أن تتسع للملفات الموجودة داخل ملف ISO."],
          ["`E2004`", "ينقص الخيار `--yes`: لا يكتب Bonk شيئًا ولا يطرح أي سؤال أبدًا."],
          ["`E4004`", "لم يأذن النظام بالوصول إلى الوحدة. شغّل الأمر من جديد واقبل الطلب."],
          ["`E4002`", "ملف أُعيدت قراءته يختلف عن ملف ISO. غيّر المنفذ أو القارئ، ثم الوحدة."],
        ),
      ],
    },
    {
      id: "script",
      title: "في سكربت",
      blocks: [
        text(
          "يأخذ `windows-usb.sh` الوحدة وملف ISO وقيمة SHA-256 الخاصة به. ينتهي برمز Bonk: 0 عندما تُكتب الوحدة وتُعاد قراءتها، وإلا فالفئة التي يعطيها `bonk explain`. وتحمل نتيجة JSON الجدول والبرامج الثابتة والشهادة، وعدد أجزاء `install.wim` في `wim_parts`.",
        ),
        WINDOWS.script,
        WINDOWS.run,
      ],
    },
  ],
};
